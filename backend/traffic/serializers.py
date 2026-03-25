from rest_framework import serializers
from .models import Alert, UserLocation, Ambulance, TrafficSignal, TrafficUser

class AlertSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Alert
        fields = '__all__'   # includes all fields from the model


class UserLocationSerializer(serializers.ModelSerializer):
    class Meta:
        model  = UserLocation
        fields = '__all__'


class AmbulanceSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Ambulance
        fields = '__all__'


class TrafficSignalSerializer(serializers.ModelSerializer):
    class Meta:
        model  = TrafficSignal
        fields = '__all__'

class TrafficUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrafficUser
        fields = ['id', 'name', 'email', 'created_at']