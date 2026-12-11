from django.urls import path

from . import views
from .seo import robots_txt, sitemap_xml

app_name = 'core'

urlpatterns = [
    path('robots.txt', robots_txt, name='robots'),
    path('sitemap.xml', sitemap_xml, name='sitemap'),
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('services/', views.services, name='services'),
    path('drivers/', views.drivers, name='drivers'),
    path('contact/', views.contact, name='contact'),
    path('service-areas/', views.service_areas, name='service_areas'),
    path(
        'kottakkal-to-kozhikode-driver/',
        views.kottakkal_to_kozhikode,
        name='kottakkal_to_kozhikode',
    ),
    path('car-rental/', views.car_rental, name='car_rental'),
    path('terms-and-conditions/', views.terms, name='terms'),
    path('faq/', views.faq, name='faq'),
]
