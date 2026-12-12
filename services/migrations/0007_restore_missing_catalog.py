from django.db import migrations


def restore_missing_catalog(apps, schema_editor):
    Category = apps.get_model('services', 'ServiceCategory')
    Service = apps.get_model('services', 'Service')
    db = schema_editor.connection.alias
    # Preserve administrator choices, including deliberately disabled services.
    if Service.objects.using(db).exists():
        return
    catalog = [
        ('airport-travel', 'Airport & Railway Station', 'airplane', [
            ('airport-pickup-dropoff', 'Airport Pickup & Drop', '600.00'),
            ('railway-station-pickup-drop', 'Railway Station Pickup & Drop', '600.00'),
        ]),
        ('daily-commute', 'Local & Daily Trips', 'car-front', [
            ('local-trip', 'Local Trip', '600.00'),
            ('office-daily-trip', 'Office / Daily Trip', '600.00'),
        ]),
        ('medical-transportation', 'Hospital & Family', 'heart-pulse', [
            ('hospital-visit', 'Hospital Visit', '600.00'),
        ]),
        ('special-events', 'Functions & Events', 'calendar-event', [
            ('wedding-function', 'Wedding / Function', '600.00'),
        ]),
        ('long-distance-outstation', 'Outstation Trips', 'signpost-2', [
            ('outstation-trip', 'Outstation Trip', '600.00'),
        ]),
        ('hourly-rentals', 'Hourly Driver', 'clock', [
            ('half-day-driver', 'Half Day Driver', '900.00'),
            ('full-day-driver', 'Full Day Driver', '1500.00'),
        ]),
    ]
    for order, (slug, name, icon, items) in enumerate(catalog, 1):
        category, _ = Category.objects.using(db).get_or_create(
            slug=slug, defaults={'name': name, 'icon': icon, 'sort_order': order}
        )
        for service_slug, service_name, price in items:
            Service.objects.using(db).get_or_create(
                slug=service_slug, defaults={
                    'category': category, 'name': service_name,
                    'description': 'Professional driver for your own car.',
                    'base_price': price, 'price_per_km': '0.00', 'is_active': True,
                }
            )


class Migration(migrations.Migration):
    dependencies = [('services', '0006_simplify_services_for_kerala')]
    operations = [migrations.RunPython(restore_missing_catalog, migrations.RunPython.noop)]
