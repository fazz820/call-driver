from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import DriverBooking, RentalBooking
from .serializers import DriverBookingSerializer, RentalBookingSerializer


class BookingPermissionMixin:
    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return [IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        if not user.is_authenticated:
            return self.queryset.none()
        if user.is_staff or user.is_superuser:
            return self.queryset.all()
        return self.queryset.filter(customer=user)


class DriverBookingViewSet(BookingPermissionMixin, viewsets.ModelViewSet):
    queryset = DriverBooking.objects.all()
    serializer_class = DriverBookingSerializer


class RentalBookingViewSet(BookingPermissionMixin, viewsets.ModelViewSet):
    queryset = RentalBooking.objects.all()
    serializer_class = RentalBookingSerializer
