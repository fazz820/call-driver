from django import forms
from django.contrib.auth.forms import (
    AuthenticationForm,
    PasswordChangeForm,
    UserCreationForm,
)

from .models import CustomUser, CustomerProfile


def add_form_control(attrs=None):
    if attrs is None:
        attrs = {}
    existing = attrs.get('class', '')
    if 'form-control' not in existing:
        attrs['class'] = f'{existing} form-control'.strip()
    return attrs


class CustomerRegistrationForm(UserCreationForm):
    email = forms.EmailField(
        required=True,
        widget=forms.EmailInput(attrs={'autocomplete': 'email', 'autofocus': True}),
        label='Email address',
    )
    first_name = forms.CharField(
        max_length=150,
        required=False,
        widget=forms.TextInput(attrs={'autocomplete': 'given-name'}),
        label='First name (optional)',
    )

    class Meta:
        model = CustomUser
        fields = ('email', 'first_name', 'password1', 'password2')

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['password1'].widget.attrs.setdefault('autocomplete', 'new-password')
        self.fields['password2'].widget.attrs.setdefault('autocomplete', 'new-password')
        self.fields['password1'].help_text = 'Use at least 8 characters.'
        self.fields['password2'].label = 'Confirm password'
        for field in self.fields.values():
            field.widget.attrs = add_form_control(field.widget.attrs)

    def _generate_username(self, email):
        base = (email.split('@')[0] or 'customer').strip().lower()
        base = ''.join(ch for ch in base if ch.isalnum() or ch in '._-')[:24] or 'customer'
        username = base
        suffix = 1
        while CustomUser.objects.filter(username=username).exists():
            tail = str(suffix)
            username = f"{base[:30 - len(tail)]}{tail}"
            suffix += 1
        return username

    def save(self, commit=True):
        user = super().save(commit=False)
        user.user_type = 'customer'
        user.email = self.cleaned_data['email'].strip().lower()
        if not user.username:
            user.username = self._generate_username(user.email)
        if commit:
            user.save()
            CustomerProfile.objects.get_or_create(user=user)
        return user


class DriverRegistrationForm(UserCreationForm):
    phone = forms.CharField(max_length=20, required=False)
    address = forms.CharField(widget=forms.Textarea, required=False)
    license_number = forms.CharField(max_length=50)
    license_expiry = forms.DateField(widget=forms.DateInput(attrs={'type': 'date'}))

    class Meta:
        model = CustomUser
        fields = (
            'email', 'username', 'first_name', 'last_name',
            'phone', 'address', 'password1', 'password2',
        )

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs = add_form_control(field.widget.attrs)

    def save(self, commit=True):
        user = super().save(commit=False)
        user.user_type = 'driver'
        if commit:
            user.save()
            from drivers.models import DriverProfile
            DriverProfile.objects.create(
                user=user,
                phone=self.cleaned_data.get('phone', ''),
                address=self.cleaned_data.get('address', ''),
                license_number=self.cleaned_data['license_number'],
                license_expiry=self.cleaned_data['license_expiry'],
            )
        return user


class LoginForm(AuthenticationForm):
    username = forms.EmailField(
        label='Email address',
        widget=forms.EmailInput(attrs={'autofocus': True, 'autocomplete': 'email'}),
    )

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['password'].widget.attrs.setdefault('autocomplete', 'current-password')
        for field in self.fields.values():
            field.widget.attrs = add_form_control(field.widget.attrs)


class ProfileUpdateForm(forms.ModelForm):
    class Meta:
        model = CustomUser
        fields = ('first_name', 'last_name', 'phone', 'address')
        widgets = {
            'address': forms.Textarea(attrs={'rows': 3}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs = add_form_control(field.widget.attrs)


class CustomerProfileForm(forms.ModelForm):
    class Meta:
        model = CustomerProfile
        fields = ('phone', 'address', 'date_of_birth')
        widgets = {
            'date_of_birth': forms.DateInput(attrs={'type': 'date'}),
            'address': forms.Textarea(attrs={'rows': 3}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs = add_form_control(field.widget.attrs)


class CustomPasswordChangeForm(PasswordChangeForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs = add_form_control(field.widget.attrs)
