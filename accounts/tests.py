from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from services.models import Service, ServiceCategory


class CustomerRegistrationTests(TestCase):
    def setUp(self):
        category = ServiceCategory.objects.create(name='Cat', slug='cat')
        self.service = Service.objects.create(
            category=category, name='Service', slug='service',
            base_price='100.00', price_per_km='0.00', is_active=True,
        )

    def test_registration_page_renders_simple_form(self):
        response = self.client.get(reverse('accounts:register_customer'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Create your account')
        self.assertNotContains(response, 'name="username"')
        self.assertNotContains(response, 'name="phone"')
        self.assertNotContains(response, 'name="address"')

    def test_customer_can_register_with_minimal_fields(self):
        response = self.client.post(reverse('accounts:register_customer'), {
            'email': 'newcustomer@example.com',
            'first_name': 'New',
            'password1': 'StrongPass123!',
            'password2': 'StrongPass123!',
        })
        self.assertRedirects(response, reverse('bookings:create'))
        User = get_user_model()
        user = User.objects.get(email='newcustomer@example.com')
        self.assertEqual(user.user_type, 'customer')
        self.assertTrue(user.check_password('StrongPass123!'))
        self.assertTrue(user.username)

    def test_authenticated_user_redirected_from_register(self):
        User = get_user_model()
        user = User.objects.create_user(
            'existing@example.com', 'StrongPass123!', username='existing', user_type='customer',
        )
        self.client.force_login(user)
        response = self.client.get(reverse('accounts:register_customer'))
        self.assertRedirects(response, reverse('dashboard:home'), fetch_redirect_response=False)


class LoginTests(TestCase):
    def setUp(self):
        User = get_user_model()
        self.user = User.objects.create_user(
            'login@example.com', 'StrongPass123!', username='loginuser', user_type='customer',
        )

    def test_login_page_renders(self):
        response = self.client.get(reverse('accounts:login'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Log in')

    def test_customer_can_login(self):
        response = self.client.post(reverse('accounts:login'), {
            'username': 'login@example.com',
            'password': 'StrongPass123!',
        })
        self.assertRedirects(response, reverse('dashboard:home'), fetch_redirect_response=False)

    def test_authenticated_user_redirected_from_login(self):
        self.client.force_login(self.user)
        response = self.client.get(reverse('accounts:login'))
        self.assertRedirects(response, reverse('dashboard:home'), fetch_redirect_response=False)
