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
]
