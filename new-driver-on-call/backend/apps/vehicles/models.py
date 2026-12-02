from django.db import models


CATEGORY_CHOICES = (
    ('Hatchback', 'Hatchback'),
    ('Sedan', 'Sedan'),
    ('SUV', 'SUV'),
)


class Vehicle(models.Model):
    name = models.CharField(max_length=150)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES)
    seating_capacity = models.PositiveIntegerField(default=5)
    transmission = models.CharField(max_length=30, default='Manual')
    fuel_type = models.CharField(max_length=30, default='Petrol')
    weekly_price = models.DecimalField(max_digits=12, decimal_places=2)
    monthly_price = models.DecimalField(max_digits=12, decimal_places=2)
    availability = models.BooleanField(default=True)
    image = models.ImageField(upload_to='vehicles/', null=True, blank=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['category', 'name']

    def __str__(self):
        return self.name
