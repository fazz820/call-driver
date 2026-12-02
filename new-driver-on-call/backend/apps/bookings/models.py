import uuid
from django.db import models
from django.contrib.auth.models import User


STATUS_CHOICES = (
    ('pending', 'Pending'),
    ('confirmed', 'Confirmed'),
    ('completed', 'Completed'),
    ('cancelled', 'Cancelled'),
)


def make_reference(prefix):
    return f'{prefix}-{uuid.uuid4().hex[:8].upper()}'


class DriverBooking(models.Model):
    customer = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, related_name='driver_bookings')
    reference = models.CharField(max_length=30, unique=True, editable=False)
    customer_name = models.CharField(max_length=150)
    mobile = models.CharField(max_length=20)
    pickup_location = models.CharField(max_length=255)
    destination = models.CharField(max_length=255)
    date = models.DateField()
    time = models.TimeField()
    vehicle_type = models.CharField(max_length=50)
    instructions = models.TextField(blank=True)
    base_amount = models.DecimalField(max_digits=10, decimal_places=2, default=500)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.reference:
            self.reference = make_reference('DR')
        super().save(*args, **kwargs)

    def __str__(self):
        return f'{self.reference} - {self.customer_name}'


class RentalBooking(models.Model):
    RENTAL_CHOICES = (('weekly', 'Weekly'), ('monthly', 'Monthly'))

    customer = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, related_name='rental_bookings')
    vehicle = models.ForeignKey('vehicles.Vehicle', null=True, blank=True, on_delete=models.SET_NULL, related_name='bookings')
    reference = models.CharField(max_length=30, unique=True, editable=False)
    customer_name = models.CharField(max_length=150)
    mobile = models.CharField(max_length=20)
    pickup_location = models.CharField(max_length=255)
    vehicle_name = models.CharField(max_length=150, blank=True)
    start_date = models.DateField()
    rental_type = models.CharField(max_length=10, choices=RENTAL_CHOICES, default='weekly')
    duration = models.PositiveIntegerField(default=1)
    notes = models.TextField(blank=True)
    quoted_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.reference:
            self.reference = make_reference('RT')
        super().save(*args, **kwargs)

    def __str__(self):
        return f'{self.reference} - {self.customer_name}'
