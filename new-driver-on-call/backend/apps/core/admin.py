from django.contrib import admin
from .models import SiteSettings, ContactEnquiry

admin.site.register(SiteSettings)
admin.site.register(ContactEnquiry)
