from django.db import models


class SiteSettings(models.Model):
    phone = models.CharField(max_length=50, blank=True, default='PLACEHOLDER - add business phone number')
    whatsapp_number = models.CharField(max_length=30, blank=True)
    email = models.CharField(max_length=150, blank=True, default='PLACEHOLDER - add business email')
    address = models.TextField(blank=True, default='PLACEHOLDER - add full office address, Kottakkal, Malappuram, Kerala')
    min_driver_booking = models.DecimalField(max_digits=10, decimal_places=2, default=500)

    class Meta:
        verbose_name = 'Site Settings'
        verbose_name_plural = 'Site Settings'

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self):
        return 'Website contact information'


class ContactEnquiry(models.Model):
    name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} - {self.phone}'
