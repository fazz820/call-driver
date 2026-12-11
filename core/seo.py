import json

from django.http import HttpResponse
from django.urls import reverse
from django.utils import timezone

from services.models import Service

from .business import get_site_settings


PUBLIC_ROUTES = (
    ('core:home', '1.0', 'weekly'),
    ('core:about', '0.7', 'monthly'),
    ('core:services', '0.9', 'weekly'),
    ('core:drivers', '0.7', 'monthly'),
    ('core:contact', '0.9', 'monthly'),
    ('core:service_areas', '0.9', 'monthly'),
    ('core:car_rental', '0.8', 'monthly'),
    ('core:terms', '0.4', 'yearly'),
    ('core:faq', '0.7', 'monthly'),
)


def _site_url(request):
    return request.build_absolute_uri('/').rstrip('/')


def _absolute(request, path):
    return f'{_site_url(request)}{path}'


def robots_txt(request):
    lines = [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin/',
        'Disallow: /accounts/',
        'Disallow: /bookings/',
        'Disallow: /dashboard/',
        'Disallow: /drivers/dashboard/',
        'Disallow: /drivers/profile/',
        'Disallow: /drivers/bookings/',
        'Disallow: /drivers/vehicles/',
        '',
        f'Sitemap: {_absolute(request, "/sitemap.xml")}',
        '',
    ]
    return HttpResponse('\n'.join(lines), content_type='text/plain')


def sitemap_xml(request):
    lastmod = timezone.now().date().isoformat()
    urls = []

    for name, priority, changefreq in PUBLIC_ROUTES:
        urls.append(
            f'  <url>\n'
            f'    <loc>{_absolute(request, reverse(name))}</loc>\n'
            f'    <lastmod>{lastmod}</lastmod>\n'
            f'    <changefreq>{changefreq}</changefreq>\n'
            f'    <priority>{priority}</priority>\n'
            f'  </url>'
        )

    for service in Service.objects.filter(is_active=True).order_by('name'):
        urls.append(
            f'  <url>\n'
            f'    <loc>{_absolute(request, reverse("services:detail", args=[service.slug]))}</loc>\n'
            f'    <lastmod>{lastmod}</lastmod>\n'
            f'    <changefreq>monthly</changefreq>\n'
            f'    <priority>0.8</priority>\n'
            f'  </url>'
        )

    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + '\n'.join(urls)
        + '\n</urlset>\n'
    )
    return HttpResponse(xml, content_type='application/xml')


def organization_schema(request):
    business = get_site_settings()
    same_as = [
        url for url in (business.facebook_url, business.instagram_url, business.twitter_url, business.linkedin_url) if url
    ]
    address = (business.address or '').replace('\n', ', ')
    schema = {
        '@context': 'https://schema.org',
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': _absolute(request, '/#organization'),
        'name': business.site_name or 'Call Driver Agency',
        'description': (
            'Call Driver Agency provides professional call driver and driver-on-call '
            'services for your own car in Calicut, Kottakkal, Malappuram, Tirur '
            'and nearby Kerala areas. Services include local and outstation travel, '
            'airport transfers, family trips and temporary driver support, with '
            'availability confirmed before booking.'
        ),
        'url': _site_url(request),
        'telephone': business.contact_phone or '',
        'email': business.contact_email or '',
        'image': _absolute(request, '/static/images/hero-luxury-car.jpg'),
        'priceRange': 'INR',
        'areaServed': [
            {'@type': 'City', 'name': 'Kozhikode'},
            {'@type': 'City', 'name': 'Calicut'},
            {'@type': 'City', 'name': 'Kottakkal'},
            {'@type': 'City', 'name': 'Malappuram'},
            {'@type': 'City', 'name': 'Tirur'},
            {'@type': 'City', 'name': 'Ernakulam'},
            {'@type': 'City', 'name': 'Kochi'},
            {'@type': 'State', 'name': 'Kerala'},
        ],
        'address': {
            '@type': 'PostalAddress',
            'streetAddress': address,
            'addressLocality': 'Tirur',
            'addressRegion': 'Kerala',
            'addressCountry': 'IN',
        },
        'openingHoursSpecification': {
            '@type': 'OpeningHoursSpecification',
            'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            'opens': '00:00',
            'closes': '23:59',
        },
        'serviceType': 'Professional driver service for customer-owned vehicles',
    }
    if business.working_hours:
        schema['openingHours'] = business.working_hours
    if same_as:
        schema['sameAs'] = same_as
    return schema


def website_schema(request):
    business = get_site_settings()
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': _absolute(request, '/#website'),
        'name': business.site_name or 'Call Driver Agency',
        'url': _site_url(request),
        'inLanguage': 'en-IN',
        'publisher': {'@id': _absolute(request, '/#organization')},
    }


BREADCRUMB_LABELS = {
    '/about/': 'About',
    '/services/': 'Services',
    '/drivers/': 'Drivers',
    '/contact/': 'Contact',
    '/faq/': 'FAQ',
    '/service-areas/': 'Service Areas',
    '/car-rental/': 'Car Rental',
    '/terms-and-conditions/': 'Terms and Conditions',
}


def _breadcrumb(items):
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'name': name, 'item': item}
            for i, (name, item) in enumerate(items)
        ],
    }


def breadcrumb_schema(request):
    path = request.path
    name = BREADCRUMB_LABELS.get(path)
    if not name:
        return None
    return _breadcrumb([('Home', _site_url(request)), (name, _absolute(request, path))])


def service_breadcrumb_schema(request, service):
    return _breadcrumb([
        ('Home', _site_url(request)),
        ('Services', _absolute(request, reverse('core:services'))),
        (service.name, _absolute(request, reverse('services:detail', args=[service.slug]))),
    ])


def service_schema(request, service):
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'name': service.name,
        'description': service.description or f'{service.name} driver-on-call service for your own car.',
        'serviceType': service.name,
        'provider': {'@id': _absolute(request, '/#organization')},
        'areaServed': {'@type': 'State', 'name': 'Kerala'},
        'url': _absolute(request, reverse('services:detail', args=[service.slug])),
    }


def faq_schema(items):
    payload = json.dumps({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
            {
                '@type': 'Question',
                'name': item['question'],
                'acceptedAnswer': {'@type': 'Answer', 'text': item['answer']},
            }
            for item in items
        ],
    }, ensure_ascii=False, separators=(',', ':'))
    return payload.replace('<', '\\u003c')


def schema_json(*schemas):
    payload = json.dumps(
        [schema for schema in schemas if schema],
        ensure_ascii=False,
        separators=(',', ':'),
    )
    return payload.replace('<', '\\u003c')
