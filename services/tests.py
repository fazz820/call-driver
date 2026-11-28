from decimal import Decimal

from django.test import SimpleTestCase, TestCase

from .pricing import (
    FIXED_SERVICE_PRICE_OVERRIDES,
    REGULAR_SERVICE_PRICE,
    VIP_SERVICE_PRICE,
    VIP_SERVICE_SLUGS,
    calculate_booking_prices,
    service_price,
)


ALL_SERVICE_SLUGS = (
    'airport-pickup-dropoff',
    'international-airport-transfer',
    'business-class-travel',
    'bar-night-out-pickups',
    'club-vip-dropoff',
    'late-night-safe-ride',
    'patient-pickup-dropoff',
    'wheelchair-accessible-transport',
    'senior-care-transport',
    'pharmacy-prescription-pickup',
    'wedding-services',
    'birthday-party-transport',
    'concert-event-shuttle',
    'graduation-day-transport',
    'corporate-travel',
    'meeting-point-transfer',
    'vip-client-transport',
    'staff-shift-transport',
    'school-run-service',
    'work-commute',
    'grocery-shopping-trips',
    'intercity-transfer',
    'outstation-trip',
    'group-tour-transport',
    'luxury-car-service',
    'champagne-package',
    'personal-chauffeur-hourly',
    'package-delivery',
    'food-grocery-delivery',
    'document-courier',
    'hourly-car-rental-driver',
    'half-day-rental',
    'full-day-rental',
    'railway-station-pickup-drop',
    'local-trip',
    'office-daily-trip',
    'hospital-visit',
    'wedding-function',
    'half-day-driver',
    'full-day-driver',
)


class Service:
    def __init__(self, slug):
        self.slug = slug


class FixedPricingTests(SimpleTestCase):
    def test_vip_slugs(self):
        self.assertEqual(VIP_SERVICE_SLUGS, {
            'club-vip-dropoff',
            'vip-client-transport',
        })

    def test_price_constants(self):
        self.assertEqual(REGULAR_SERVICE_PRICE, Decimal('600.00'))
        self.assertEqual(VIP_SERVICE_PRICE, Decimal('1000.00'))

    def test_price_overrides(self):
        self.assertEqual(FIXED_SERVICE_PRICE_OVERRIDES, {
            'club-vip-dropoff': Decimal('1000.00'),
            'vip-client-transport': Decimal('1000.00'),
            'half-day-rental': Decimal('900.00'),
            'half-day-driver': Decimal('900.00'),
            'full-day-rental': Decimal('1500.00'),
            'full-day-driver': Decimal('1500.00'),
        })

    def test_all_regular_services_are_exactly_600(self):
        for slug in ALL_SERVICE_SLUGS:
            if slug in FIXED_SERVICE_PRICE_OVERRIDES:
                continue
            with self.subTest(slug=slug):
                self.assertEqual(service_price(Service(slug)), Decimal('600.00'))

    def test_special_services_use_exact_fixed_prices(self):
        for slug, expected in FIXED_SERVICE_PRICE_OVERRIDES.items():
            with self.subTest(slug=slug):
                self.assertEqual(service_price(Service(slug)), expected)

    def test_booking_calculation_is_fixed_and_ignores_distance(self):
        for slug in ALL_SERVICE_SLUGS:
            expected = FIXED_SERVICE_PRICE_OVERRIDES.get(slug, REGULAR_SERVICE_PRICE)
            with self.subTest(slug=slug):
                self.assertEqual(
                    calculate_booking_prices(Service(slug), Decimal('123.45')),
                    (expected, Decimal('0.00'), expected),
                )


class ServiceCatalogTests(TestCase):
    def test_active_services_are_kerala_friendly(self):
        from django.apps import apps as django_apps
        from .models import Service, ServiceCategory
        from services.migrations import __package__  # noqa: F401
        import importlib

        # Seed representative old services then apply data migration.
        Service.objects.all().delete()
        ServiceCategory.objects.all().delete()
        cat = ServiceCategory.objects.create(name='Old', slug='old-cat')
        for slug, name in [
            ('airport-pickup-dropoff', 'Airport Pickup & Drop-Off'),
            ('work-commute', 'Work Commute'),
            ('patient-pickup-dropoff', 'Patient Pickup & Drop-Off'),
            ('wedding-services', 'Wedding Services'),
            ('outstation-trip', 'Outstation Trip'),
            ('half-day-rental', 'Half-Day Rental'),
            ('full-day-rental', 'Full-Day Rental'),
            ('bar-night-out-pickups', 'Bar & Night-Out Pickups'),
        ]:
            Service.objects.create(category=cat, name=name, slug=slug, base_price='600.00', price_per_km='0.00', is_active=True)

        mig = importlib.import_module('services.migrations.0006_simplify_services_for_kerala')
        mig.simplify_services(django_apps, None)

        active = list(Service.objects.filter(is_active=True).order_by('category__sort_order', 'name').values_list('slug', flat=True))
        self.assertEqual(active, [
            'airport-pickup-dropoff',
            'railway-station-pickup-drop',
            'local-trip',
            'office-daily-trip',
            'hospital-visit',
            'wedding-function',
            'outstation-trip',
            'full-day-driver',
            'half-day-driver',
        ])
        self.assertFalse(Service.objects.filter(slug='bar-night-out-pickups', is_active=True).exists())
