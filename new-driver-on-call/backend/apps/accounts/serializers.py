from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Profile


class UserSerializer(serializers.ModelSerializer):
    phone = serializers.CharField(source='profile.phone', read_only=True, default='')
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'full_name', 'phone', 'is_staff', 'is_superuser', 'date_joined']
        read_only_fields = fields

    def get_full_name(self, obj):
        full_name = getattr(obj.profile, 'full_name', '')
        return full_name or obj.get_full_name() or obj.username


class RegisterSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(max_length=150, write_only=True)
    phone = serializers.CharField(max_length=20, write_only=True)
    confirm_password = serializers.CharField(write_only=True, style={'input_type': 'password'})

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'confirm_password', 'full_name', 'phone']
        extra_kwargs = {'password': {'write_only': True}}

    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError({'confirm_password': 'Passwords do not match.'})
        if User.objects.filter(username__iexact=attrs['username']).exists():
            raise serializers.ValidationError({'username': 'This username is already taken.'})
        return attrs

    def create(self, validated_data):
        full_name = validated_data.pop('full_name')
        phone = validated_data.pop('phone')
        validated_data.pop('confirm_password')
        parts = full_name.strip().split(' ', 1)
        user = User(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            first_name=parts[0],
            last_name=parts[1] if len(parts) > 1 else '',
        )
        user.set_password(validated_data['password'])
        user.save()
        Profile.objects.update_or_create(user=user, defaults={'full_name': full_name, 'phone': phone})
        return user
