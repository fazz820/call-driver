from rest_framework import serializers
from apps.vehicles.serializers import VehicleSerializer
from apps.core.models import SiteSettings
from .models import DriverBooking, RentalBooking


class DriverBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = DriverBooking
        fields = '__all__'
        read_only_fields = ['id', 'reference', 'created_at', 'updated_at', 'customer']

    def create(self, validated_data):
        settings = SiteSettings.load()
        validated_data['base_amount'] = settings.min_driver_booking
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['customer'] = request.user
        return super().create(validated_data)


class RentalBookingSerializer(serializers.ModelSerializer):
    vehicle_details = VehicleSerializer(source='vehicle', read_only=True)

    class Meta:
        model = RentalBooking
        fields = '__all__'
        read_only_fields = ['id', 'reference', 'created_at', 'updated_at', 'customer', 'quoted_price']

    def create(self, validated_data):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['customer'] = request.user
        vehicle = validated_data.get('vehicle')
        if vehicle and not validated_data.get('vehicle_name'):
            validated_data['vehicle_name'] = vehicle.name
            prices = {'weekly': vehicle.weekly_price, 'monthly': vehicle.monthly_price}
            duration = validated_data.get('duration', 1)
            validated_data['quoted_price'] = prices.get(validated_data.get('rental_type'), 0) * duration
        return super().create(validated_data)
