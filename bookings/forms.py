from django import forms

from drivers.models import DriverProfile
from services.models import Service
from services.pricing import calculate_booking_prices

from .models import Booking, BookingStatus


class BookingCreateForm(forms.ModelForm):
    pickup_time = forms.DateTimeField(
        input_formats=['%Y-%m-%dT%H:%M'],
        widget=forms.DateTimeInput(
            format='%Y-%m-%dT%H:%M',
            attrs={
                'type': 'datetime-local',
                'class': 'form-control',
                'autocomplete': 'off',
            },
        ),
        label='Pickup date and time (IST)',
    )

    class Meta:
        model = Booking
        fields = (
            'service', 'pickup_location', 'dropoff_location',
            'pickup_time', 'notes',
        )
        labels = {
            'service': 'What kind of driver service do you need?',
            'pickup_location': 'Pickup location',
            'dropoff_location': 'Destination',
            'notes': 'Anything the driver should know? (optional)',
        }
        widgets = {
            'service': forms.Select(attrs={'class': 'form-select'}),
            'pickup_location': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': 'Area, landmark, or full pickup address',
                'autocomplete': 'street-address',
            }),
            'dropoff_location': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': 'Area, landmark, or destination address',
            }),
            'notes': forms.Textarea(attrs={
                'rows': 3,
                'class': 'form-control',
                'placeholder': 'Optional details such as luggage or a pickup landmark',
            }),
        }

    def __init__(self, *args, **kwargs):
        self.user = kwargs.pop('user', None)
        super().__init__(*args, **kwargs)
        self.fields['service'].queryset = Service.objects.filter(
            is_active=True
        ).select_related('category')
        self.fields['service'].empty_label = 'Choose a service'
        from django.utils import timezone
        min_pickup = timezone.localtime(timezone.now()).replace(second=0, microsecond=0)
        min_value = min_pickup.strftime('%Y-%m-%dT%H:%M')
        self.fields['pickup_time'].widget.attrs['min'] = min_value
        self.fields['pickup_time'].help_text = 'Choose a date and time that is now or later.'
        for field in self.fields.values():
            css = field.widget.attrs.get('class', '')
            if isinstance(field.widget, forms.Select):
                field.widget.attrs['class'] = f'{css} form-select'.strip()
            elif 'form-control' not in css:
                field.widget.attrs['class'] = f'{css} form-control'.strip()

    def clean(self):
        cleaned = super().clean()
        pickup = (cleaned.get('pickup_location') or '').strip()
        dropoff = (cleaned.get('dropoff_location') or '').strip()
        if pickup and dropoff and pickup.casefold() == dropoff.casefold():
            self.add_error(
                'dropoff_location',
                'Enter a destination different from the pickup location.',
            )
        if pickup:
            cleaned['pickup_location'] = pickup
        if dropoff:
            cleaned['dropoff_location'] = dropoff
        pickup_time = cleaned.get('pickup_time')
        if pickup_time:
            from django.utils import timezone
            if pickup_time < timezone.now():
                self.add_error('pickup_time', 'Please choose a pickup date and time in the future.')
        return cleaned

    def save(self, commit=True):
        instance = super().save(commit=False)
        (
            instance.base_price,
            instance.distance_price,
            instance.total_price,
        ) = calculate_booking_prices(instance.service)
        if commit:
            instance.save()
            instance.log_status_change(
                BookingStatus.PENDING, 'Booking created', user=self.user
            )
        return instance


class AssignDriverForm(forms.ModelForm):
    driver = forms.ModelChoiceField(
        queryset=DriverProfile.objects.filter(is_available=True),
        required=True,
        label='Select Driver',
        widget=forms.Select(attrs={'class': 'form-select'}),
    )

    class Meta:
        model = Booking
        fields = ('driver',)


class BookingStatusUpdateForm(forms.Form):
    status = forms.ChoiceField(
        choices=BookingStatus.choices,
        widget=forms.Select(attrs={'class': 'form-select'}),
    )
    notes = forms.CharField(
        required=False,
        widget=forms.Textarea(attrs={'rows': 2, 'class': 'form-control'}),
        label='Status notes (optional)',
    )

    def __init__(self, *args, **kwargs):
        self.actor = kwargs.pop('actor', None)
        self.booking = kwargs.pop('booking', None)
        super().__init__(*args, **kwargs)
        if self.actor and self.actor.user_type == 'driver' and self.booking:
            allowed_next = {
                BookingStatus.CONFIRMED: [
                    BookingStatus.IN_PROGRESS,
                    BookingStatus.NO_SHOW,
                ],
                BookingStatus.IN_PROGRESS: [
                    BookingStatus.COMPLETED,
                    BookingStatus.NO_SHOW,
                ],
            }
            allowed = allowed_next.get(self.booking.status, [])
            self.fields['status'].choices = [
                (status, label)
                for status, label in BookingStatus.choices
                if status in allowed
            ]
