from rest_framework import serializers
from django.contrib.auth.models import User
from .models import TravelRequest

# Serializer for displaying user info
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

# Register serializer for creating users
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        # Create user with hashed password
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password']
        )
        return user

# Updated TravelRequest serializer
class TravelRequestSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)  # show user info but read-only

    class Meta:
        model = TravelRequest
        fields = [
            'id', 'user', 'departure', 'destination', 'start_date', 'end_date',
            'transport_mode', 'adults', 'children', 'infants', 'reason', 'status'
        ]
        read_only_fields = ['user', 'status']  # user auto-set from request, status default='Pending'