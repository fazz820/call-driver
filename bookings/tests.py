from datetime import date, timedelta
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import TestCase, SimpleTestCase
from django.urls import reverse
from django.utils import timezone

from core.templatetags.money import inr
from drivers.models import DriverProfile
from services.models import Service, ServiceCategory

from .forms import BookingCreateForm, BookingStatusUpdateForm
from .models import Booking, BookingStatus


class BookingAccessControlTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        User = get_user_model()
        cls.customer = User.objects.create_user(
            'customer@example.invalid', 'test-password', username='customer-test',
            user_type='customer',
        )
        cls.other_customer = User.objects.create_user(
            'other@example.invalid', 'test-password', username='other-customer-test',
            user_type='customer',
        )
        cls.driver_user = User.objects.create_user(
            'driver@example.invalid', 'test-password', username='driver-test',
            user_type='driver',
        )
        cls.other_driver_user = User.objects.create_user(
            'other-driver@example.invalid', 'test-password', username='other-driver-test',
            user_type='driver',
        )
        expiry = date.today() + timedelta(days=365)
        cls.driver = DriverProfile.objects.create(
            user=cls.driver_user, license_number='TEST-LIC-001', license_expiry=expiry,
        )
        cls.other_driver = DriverProfile.objects.create(
            user=cls.other_driver_user, license_number='TEST-LIC-002', license_expiry=expiry,
        )
        category = ServiceCategory.objects.create(name='Test category', slug='test-category')
        cls.service = Service.objects.create(
            category=category, name='Test service', slug='test-service',
            base_price=Decimal('100.00'), price_per_km=Decimal('5.00'),
            is_active=True,
        )
        future_pickup = timezone.now() + timedelta(days=2)
        cls.unassigned_booking = Booking.objects.create(
            customer=cls.customer, service=cls.service,
            pickup_location='Kozhikode station', dropoff_location='Beach road',
            pickup_time=future_pickup, status=BookingStatus.PENDING,
            base_price=Decimal('100.00'), distance_price=Decimal('0.00'),
            total_price=Decimal('100.00'),
        )
        cls.other_driver_booking = Booking.objects.create(
            customer=cls.other_customer, driver=cls.other_driver, service=cls.service,
            pickup_location='City centre', dropoff_location='Airport road',
            pickup_time=future_pickup, status=BookingStatus.CONFIRMED,
            base_price=Decimal('100.00'), distance_price=Decimal('0.00'),
            total_price=Decimal('100.00'),
        )
        cls.own_driver_booking = Booking.objects.create(
            customer=cls.customer, driver=cls.driver, service=cls.service,
            pickup_location='Mananchira', dropoff_location='Medical College',
            pickup_time=future_pickup, status=BookingStatus.CONFIRMED,
            base_price=Decimal('100.00'), distance_price=Decimal('0.00'),
            total_price=Decimal('100.00'),
        )

    def test_driver_list_contains_only_bookings_assigned_to_that_driver(self):
        self.client.force_login(self.driver_user)
        response = self.client.get(reverse('bookings:list'))
        self.assertEqual(response.status_code, 200)
        ids = {item.pk for item in response.context['bookings']}
        self.assertEqual(ids, {self.own_driver_booking.pk})

    def test_driver_cannot_view_unassigned_booking(self):
        self.client.force_login(self.driver_user)
        response = self.client.get(
            reverse('bookings:detail', kwargs={'pk': self.unassigned_booking.pk})
        )
        self.assertEqual(response.status_code, 404)

    def test_driver_cannot_change_status_of_unassigned_booking(self):
        self.client.force_login(self.driver_user)
        response = self.client.post(
            reverse('bookings:status_update', kwargs={'pk': self.unassigned_booking.pk}),
            {'status': BookingStatus.IN_PROGRESS, 'notes': 'Synthetic test request'},
        )
        self.assertEqual(response.status_code, 404)

    def test_driver_cannot_view_another_drivers_booking(self):
        self.client.force_login(self.driver_user)
        response = self.client.get(
            reverse('bookings:detail', kwargs={'pk': self.other_driver_booking.pk})
        )
        self.assertEqual(response.status_code, 404)

    def test_driver_cannot_change_status_of_another_drivers_booking(self):
        self.client.force_login(self.driver_user)
        response = self.client.post(
            reverse('bookings:status_update', kwargs={'pk': self.other_driver_booking.pk}),
            {'status': BookingStatus.IN_PROGRESS, 'notes': 'Synthetic test request'},
        )
        self.assertEqual(response.status_code, 404)

    def test_customer_cannot_view_another_customers_booking(self):
        self.client.force_login(self.customer)
        response = self.client.get(
            reverse('bookings:detail', kwargs={'pk': self.other_driver_booking.pk})
        )
        self.assertEqual(response.status_code, 404)

    def test_driver_status_choices_follow_booking_lifecycle(self):
        form = BookingStatusUpdateForm(
            booking=self.own_driver_booking, actor=self.driver_user,
        )
        self.assertEqual(
            [value for value, _ in form.fields['status'].choices],
            [BookingStatus.IN_PROGRESS, BookingStatus.NO_SHOW],
        )


class BookingTimeAndPriceTests(TestCase):
    def setUp(self):
        User = get_user_model()
        self.customer = User.objects.create_user(
            'time-test@example.invalid', 'test-password', username='time-test',
            user_type='customer',
        )
        category = ServiceCategory.objects.create(name='Test category', slug='time-test-category')
        self.service = Service.objects.create(
            category=category, name='Test service', slug='time-test-service',
            base_price=Decimal('125.00'), price_per_km=Decimal('7.50'),
            is_active=True,
        )

    def test_datetime_local_input_is_interpreted_as_ist_and_numeric_fare_is_preserved(self):
        local_pickup = timezone.localtime(timezone.now()) + timedelta(days=2)
        submitted = local_pickup.replace(second=0, microsecond=0).strftime('%Y-%m-%dT%H:%M')
        form = BookingCreateForm(data={
            'service': str(self.service.pk),
            'pickup_location': 'Kozhikode station',
            'dropoff_location': 'Beach road',
            'pickup_time': submitted,
            'notes': '',
        }, user=self.customer)
        self.assertTrue(form.is_valid(), form.errors)
        pickup = form.cleaned_data['pickup_time']
        self.assertEqual(timezone.localtime(pickup).strftime('%Y-%m-%dT%H:%M'), submitted)
        form.instance.customer = self.customer
        booking = form.save()
        self.assertEqual(booking.base_price, Decimal('600.00'))
        self.assertEqual(booking.distance_price, Decimal('0.00'))
        self.assertEqual(booking.total_price, Decimal('600.00'))
        self.assertIsNone(booking.distance_km)

    def test_vip_booking_uses_fixed_1000_price(self):
        local_pickup = timezone.localtime(timezone.now()) + timedelta(days=2)
        vip_service, _ = Service.objects.update_or_create(
            slug='vip-client-transport',
            defaults={
                'category': self.service.category,
                'name': 'VIP test service',
                'base_price': Decimal('1.00'),
                'price_per_km': Decimal('99.00'),
                'is_active': True,
            },
        )
        form = BookingCreateForm(data={
            'service': str(vip_service.pk),
            'pickup_location': 'Kozhikode station',
            'dropoff_location': 'Beach road',
            'pickup_time': local_pickup.replace(second=0, microsecond=0).strftime('%Y-%m-%dT%H:%M'),
            'notes': '',
        }, user=self.customer)
        self.assertTrue(form.is_valid(), form.errors)
        form.instance.customer = self.customer
        booking = form.save()
        self.assertEqual(booking.base_price, Decimal('1000.00'))
        self.assertEqual(booking.distance_price, Decimal('0.00'))
        self.assertEqual(booking.total_price, Decimal('1000.00'))

    def test_car_rental_bookings_use_fixed_prices(self):
        local_pickup = timezone.localtime(timezone.now()) + timedelta(days=2)
        rentals = (
            ('half-day-rental', 'Half-day test rental', Decimal('900.00')),
            ('full-day-rental', 'Full-day test rental', Decimal('1500.00')),
        )
        for slug, name, expected in rentals:
            with self.subTest(slug=slug):
                rental_service, _ = Service.objects.update_or_create(
                    slug=slug,
                    defaults={
                        'category': self.service.category,
                        'name': name,
                        'base_price': Decimal('1.00'),
                        'price_per_km': Decimal('99.00'),
                        'is_active': True,
                    },
                )
                form = BookingCreateForm(data={
                    'service': str(rental_service.pk),
                    'pickup_location': 'Kozhikode station',
                    'dropoff_location': 'Beach road',
                    'pickup_time': local_pickup.replace(second=0, microsecond=0).strftime('%Y-%m-%dT%H:%M'),
                    'notes': '',
                }, user=self.customer)
                self.assertTrue(form.is_valid(), form.errors)
                form.instance.customer = self.customer
                booking = form.save()
                self.assertEqual(booking.base_price, expected)
                self.assertEqual(booking.distance_price, Decimal('0.00'))
                self.assertEqual(booking.total_price, expected)

    def test_identical_pickup_and_destination_is_rejected(self):
        local_pickup = timezone.localtime(timezone.now()) + timedelta(days=2)
        form = BookingCreateForm(data={
            'service': str(self.service.pk),
            'pickup_location': 'Same place',
            'dropoff_location': ' same place ',
            'pickup_time': local_pickup.replace(second=0, microsecond=0).strftime('%Y-%m-%dT%H:%M'),
            'notes': '',
        }, user=self.customer)
        self.assertFalse(form.is_valid())
        self.assertIn('dropoff_location', form.errors)


class IndianRupeeFormattingTests(SimpleTestCase):
    def test_indian_grouping_and_two_decimal_places(self):
        self.assertEqual(inr(Decimal('1234567.8')), '₹12,34,567.80')

    def test_zero_and_negative_amounts(self):
        self.assertEqual(inr(0), '₹0.00')
        self.assertEqual(inr(Decimal('-99.5')), '-₹99.50')


class BookingCreateFlowTests(TestCase):
    def setUp(self):
        User = get_user_model()
        self.customer = User.objects.create_user(
            'flow@example.invalid', 'StrongPass123!', username='flow-customer', user_type='customer',
        )
        category = ServiceCategory.objects.create(name='Flow category', slug='flow-category')
        self.service = Service.objects.create(
            category=category, name='Flow service', slug='flow-service',
            base_price=Decimal('100.00'), price_per_km=Decimal('0.00'), is_active=True,
        )

    def test_booking_create_requires_login(self):
        response = self.client.get(reverse('bookings:create'))
        self.assertEqual(response.status_code, 302)
        self.assertIn(reverse('accounts:login'), response.url)

    def test_customer_can_create_booking(self):
        self.client.force_login(self.customer)
        pickup = (timezone.localtime(timezone.now()) + timedelta(days=1)).replace(
            second=0, microsecond=0
        ).strftime('%Y-%m-%dT%H:%M')
        response = self.client.post(reverse('bookings:create'), {
            'service': str(self.service.pk),
            'pickup_location': 'Kozhikode',
            'dropoff_location': 'Beach',
            'pickup_time': pickup,
            'notes': '',
        })
        self.assertEqual(Booking.objects.count(), 1)
        booking = Booking.objects.first()
        self.assertRedirects(response, reverse('bookings:detail', kwargs={'pk': booking.pk}))
        self.assertEqual(booking.customer, self.customer)
        self.assertEqual(booking.status, BookingStatus.PENDING)

    def test_past_pickup_time_rejected(self):
        self.client.force_login(self.customer)
        pickup = (timezone.localtime(timezone.now()) - timedelta(hours=1)).replace(
            second=0, microsecond=0
        ).strftime('%Y-%m-%dT%H:%M')
        response = self.client.post(reverse('bookings:create'), {
            'service': str(self.service.pk),
            'pickup_location': 'Kozhikode',
            'dropoff_location': 'Beach',
            'pickup_time': pickup,
            'notes': '',
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(Booking.objects.count(), 0)
        self.assertContains(response, 'future')
