from django.urls import include, path
from rest_framework.routers import DefaultRouter
from apps.accounts.views import RegisterView, LoginView, MeView, CustomerListView
from apps.bookings.views import DriverBookingViewSet, RentalBookingViewSet
from apps.vehicles.views import VehicleViewSet
from apps.drivers.views import DriverViewSet
from apps.core.views import SiteSettingsView, SiteSettingsUpdateView, EnquiryViewSet

router = DefaultRouter()
router.register('driver-bookings', DriverBookingViewSet, basename='driver-bookings')
router.register('rental-bookings', RentalBookingViewSet, basename='rental-bookings')
router.register('vehicles', VehicleViewSet, basename='vehicles')
router.register('drivers', DriverViewSet, basename='drivers')
router.register('enquiries', EnquiryViewSet, basename='enquiries')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
    path('auth/me/', MeView.as_view(), name='me'),
    path('auth/customers/', CustomerListView.as_view(), name='customers'),
    path('site-settings/', SiteSettingsView.as_view(), name='site-settings'),
    path('site-settings/update/', SiteSettingsUpdateView.as_view(), name='site-settings-update'),
    path('', include(router.urls)),
]
