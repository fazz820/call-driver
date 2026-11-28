from django.db import migrations


def simplify_services(apps, schema_editor):
    ServiceCategory = apps.get_model('services', 'ServiceCategory')
    Service = apps.get_model('services', 'Service')

    categories = [
        {
            'name': 'Airport & Railway Station',
            'slug': 'airport-travel',
            'description': 'Driver service for airport and railway station trips.',
            'icon': 'airplane',
            'sort_order': 1,
        },
        {
            'name': 'Local & Daily Trips',
            'slug': 'daily-commute',
            'description': 'Driver service for local travel and regular trips.',
            'icon': 'car-front',
            'sort_order': 2,
        },
        {
            'name': 'Hospital & Family',
            'slug': 'medical-transportation',
            'description': 'Safe driver service for hospital visits and family needs.',
            'icon': 'heart-pulse',
            'sort_order': 3,
        },
        {
            'name': 'Functions & Events',
            'slug': 'special-events',
            'description': 'Driver service for weddings, functions, and family events.',
            'icon': 'calendar-event',
            'sort_order': 4,
        },
        {
            'name': 'Outstation Trips',
            'slug': 'long-distance-outstation',
            'description': 'Driver service for trips outside your city.',
            'icon': 'signpost-2',
            'sort_order': 5,
        },
        {
            'name': 'Hourly Driver',
            'slug': 'hourly-rentals',
            'description': 'Driver service for a few hours or a full day.',
            'icon': 'clock',
            'sort_order': 6,
        },
    ]

    category_objs = {}
    for data in categories:
        obj, _ = ServiceCategory.objects.get_or_create(
            slug=data['slug'], defaults=data,
        )
        for field, value in data.items():
            setattr(obj, field, value)
        obj.save()
        category_objs[data['slug']] = obj

    keep = {
        'airport-pickup-dropoff': {
            'name': 'Airport Pickup & Drop',
            'description': 'Driver for airport pickup or drop in your own car.',
            'category': 'airport-travel',
            'is_active': True,
        },
        'work-commute': {
            'name': 'Local Trip',
            'slug': 'local-trip',
            'description': 'Driver for local travel within the city or nearby areas.',
            'category': 'daily-commute',
            'is_active': True,
        },
        'patient-pickup-dropoff': {
            'name': 'Hospital Visit',
            'slug': 'hospital-visit',
            'description': 'Driver for hospital visits, checkups, and medical travel.',
            'category': 'medical-transportation',
            'is_active': True,
        },
        'wedding-services': {
            'name': 'Wedding / Function',
            'slug': 'wedding-function',
            'description': 'Driver for weddings, family functions, and special occasions.',
            'category': 'special-events',
            'is_active': True,
        },
        'outstation-trip': {
            'name': 'Outstation Trip',
            'description': 'Driver for outstation travel and long-distance trips.',
            'category': 'long-distance-outstation',
            'is_active': True,
        },
        'half-day-rental': {
            'name': 'Half Day Driver',
            'slug': 'half-day-driver',
            'description': 'Driver for your car for half a day.',
            'category': 'hourly-rentals',
            'is_active': True,
        },
        'full-day-rental': {
            'name': 'Full Day Driver',
            'slug': 'full-day-driver',
            'description': 'Driver for your car for a full day.',
            'category': 'hourly-rentals',
            'is_active': True,
        },
    }

    for old_slug, data in keep.items():
        service = Service.objects.filter(slug=old_slug).first()
        if not service:
            continue
        service.name = data['name']
        service.description = data['description']
        service.category = category_objs[data['category']]
        service.is_active = data['is_active']
        target_slug = data.get('slug', old_slug)
        if service.slug != target_slug and not Service.objects.filter(slug=target_slug).exclude(pk=service.pk).exists():
            service.slug = target_slug
        service.save()

    extra_services = [
        {
            'slug': 'railway-station-pickup-drop',
            'name': 'Railway Station Pickup & Drop',
            'description': 'Driver for railway station pickup or drop in your own car.',
            'category': 'airport-travel',
            'base_price': '600.00',
            'price_per_km': '0.00',
            'duration_minutes': 60,
            'is_active': True,
        },
        {
            'slug': 'office-daily-trip',
            'name': 'Office / Daily Trip',
            'description': 'Driver for office travel or regular daily trips.',
            'category': 'daily-commute',
            'base_price': '600.00',
            'price_per_km': '0.00',
            'duration_minutes': 60,
            'is_active': True,
        },
    ]
    for data in extra_services:
        category_slug = data.pop('category')
        obj, _ = Service.objects.get_or_create(
            slug=data['slug'],
            defaults={**data, 'category': category_objs[category_slug]},
        )
        obj.name = data['name']
        obj.description = data['description']
        obj.category = category_objs[category_slug]
        obj.is_active = True
        if not obj.base_price:
            obj.base_price = data['base_price']
        obj.price_per_km = data.get('price_per_km', obj.price_per_km)
        obj.duration_minutes = data.get('duration_minutes', obj.duration_minutes)
        obj.save()

    kept_slugs = set(keep.keys()) | {s['slug'] for s in extra_services} | {'local-trip', 'hospital-visit', 'wedding-function', 'half-day-driver', 'full-day-driver'}
    # Preserve old slugs that were renamed so relations remain intact.
    renamed_old = {'work-commute', 'patient-pickup-dropoff', 'wedding-services', 'half-day-rental', 'full-day-rental'}
    Service.objects.exclude(slug__in=kept_slugs).exclude(slug__in=renamed_old).update(is_active=False)

    # Hide categories that no longer have active services.
    for slug in ['night-life', 'corporate-business', 'luxury-vip', 'errands-delivery']:
        ServiceCategory.objects.filter(slug=slug).update(
            name={
                'night-life': 'Night Travel',
                'corporate-business': 'Business Travel',
                'luxury-vip': 'Premium Travel',
                'errands-delivery': 'Other Services',
            }[slug]
        )
    for cat in ServiceCategory.objects.all():
        if not cat.services.filter(is_active=True).exists():
            # Keep category record for data integrity; it won't show in active listings.
            pass


def reverse_simplify(apps, schema_editor):
    Service = apps.get_model('services', 'Service')
    Service.objects.update(is_active=True)


class Migration(migrations.Migration):

    dependencies = [
        ('services', '0005_service_video'),
    ]

    operations = [
        migrations.RunPython(simplify_services, reverse_simplify),
    ]
