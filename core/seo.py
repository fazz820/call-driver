from urllib.parse import urljoin
from xml.etree.ElementTree import Element, SubElement, tostring

from django.http import HttpResponse
from django.urls import reverse

from services.models import Service


PUBLIC_ROUTES = ('core:home', 'core:about', 'core:services', 'core:drivers', 'core:contact')


def robots_txt(request):
    sitemap_url = request.build_absolute_uri(reverse('core:sitemap'))
    content = '\n'.join([
        'User-agent: *',
        'Allow: /',
        'Disallow: /accounts/',
        'Disallow: /bookings/',
        'Disallow: /dashboard/',
        f'Sitemap: {sitemap_url}',
        '',
    ])
    return HttpResponse(content, content_type='text/plain; charset=utf-8')


def sitemap_xml(request):
    root = Element('urlset', {'xmlns': 'http://www.sitemaps.org/schemas/sitemap/0.9'})
    public_paths = [reverse(route_name) for route_name in PUBLIC_ROUTES]
    public_paths.extend(
        reverse('services:detail', kwargs={'slug': slug})
        for slug in Service.objects.filter(is_active=True).values_list('slug', flat=True)
    )
    origin = request.build_absolute_uri('/')
    for path in public_paths:
        node = SubElement(root, 'url')
        SubElement(node, 'loc').text = urljoin(origin, path.lstrip('/'))
    xml = tostring(root, encoding='utf-8', xml_declaration=True)
    return HttpResponse(xml, content_type='application/xml; charset=utf-8')
