from django.test import TestCase


class PublicPageTests(TestCase):
    def test_new_seo_pages_render(self):
        for url in (
            '/service-areas/',
            '/kottakkal-to-kozhikode-driver/',
            '/faq/',
        ):
            with self.subTest(url=url):
                response = self.client.get(url)
                self.assertEqual(response.status_code, 200)

    def test_home_has_location_title_and_schema(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Kottakkal')
        self.assertContains(response, 'application/ld+json')
        self.assertContains(response, 'ProfessionalService')

    def test_robots_points_to_sitemap(self):
        response = self.client.get('/robots.txt')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Sitemap:')
        self.assertContains(response, 'Disallow: /admin/')

    def test_sitemap_lists_new_pages(self):
        response = self.client.get('/sitemap.xml')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, '/service-areas/')
        self.assertContains(response, '/kottakkal-to-kozhikode-driver/')
        self.assertContains(response, '/faq/')
