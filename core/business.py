from .models import SiteSettings

PUBLIC_PHONE = '+91 79092 51054'
PUBLIC_ADDRESS = 'Thalakkadathur, Tirur, Kerala, India.'

DEFAULT_BUSINESS = {
    'site_name': 'Call Driver Agency',
    'tagline': 'Professional driver service for your own car in Kerala',
    'contact_phone': PUBLIC_PHONE,
    'contact_email': 'info@calldriveragency.com',
    'address': PUBLIC_ADDRESS,
    'working_hours': 'Mon - Sun: 24/7',
}


def get_site_settings():
    settings_obj = SiteSettings.objects.first()
    if settings_obj is None:
        settings_obj = SiteSettings(**DEFAULT_BUSINESS)

    for field, value in DEFAULT_BUSINESS.items():
        if not getattr(settings_obj, field, ''):
            setattr(settings_obj, field, value)

    settings_obj.contact_phone = PUBLIC_PHONE
    settings_obj.address = PUBLIC_ADDRESS
    return settings_obj
