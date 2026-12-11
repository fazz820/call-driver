from django.test import TestCase


class PublicPageTests(TestCase):
    def test_public_pages_render(self):
        for url in (
            '/',
            '/about/',
            '/services/',
            '/drivers/',
            '/contact/',
            '/service-areas/',
            '/car-rental/',
            '/terms-and-conditions/',
            '/faq/',
        ):
            with self.subTest(url=url):
                response = self.client.get(url)
                self.assertEqual(response.status_code, 200)

    def test_route_page_redirects_to_service_areas(self):
        response = self.client.get('/kottakkal-to-kozhikode-driver/')
        self.assertEqual(response.status_code, 301)
        self.assertEqual(response.url, '/service-areas/')

    def test_home_has_required_content(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Kozhikode (Calicut)')
        self.assertContains(response, '+91 79092 51054')
        self.assertContains(response, 'Thalakkadathur, Tirur, Kerala, India.')
        self.assertContains(response, 'We provide professional drivers for a wide range of vehicles.')
        self.assertContains(response, 'application/ld+json')

    def test_contact_and_footer_pages_have_terms_and_car_rental(self):
        home = self.client.get('/')
        self.assertContains(home, '/car-rental/')
        self.assertContains(home, '/terms-and-conditions/')

    def test_robots_and_sitemap(self):
        robots = self.client.get('/robots.txt')
        self.assertEqual(robots.status_code, 200)
        self.assertContains(robots, 'Sitemap:')
        sitemap = self.client.get('/sitemap.xml')
        self.assertEqual(sitemap.status_code, 200)
        self.assertContains(sitemap, '/service-areas/')
        self.assertContains(sitemap, '/car-rental/')
        self.assertContains(sitemap, '/terms-and-conditions/')
        self.assertNotContains(sitemap, '/kottakkal-to-kozhikode-driver/')
