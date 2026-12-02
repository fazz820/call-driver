from .models import SiteSettings

DEFAULT_BUSINESS = {
    'site_name': 'Call Driver Agency',
    'tagline': 'Your Reliable Travel Partner',
    'contact_phone': '+91 79092 51054',
    'contact_email': 'info@calldriveragency.com',
    'address': 'Thalakkadathur, Tirur\nMalappuram, Kerala - 676103',
    'working_hours': 'Mon - Sun: 24/7',
}


def get_site_settings():
    """Return SiteSettings with public business details filled from safe defaults.

    Values are only patched in memory; nothing is written to the database.
    """
    settings_obj = SiteSettings.objects.first()
    if settings_obj is None:
        settings_obj = SiteSettings(**DEFAULT_BUSINESS)

    for field, value in DEFAULT_BUSINESS.items():
        if not getattr(settings_obj, field, ''):
            setattr(settings_obj, field, value)

    return settings_obj
