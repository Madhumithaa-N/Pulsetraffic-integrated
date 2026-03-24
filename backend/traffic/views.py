from rest_framework.decorators import api_view
from rest_framework.response   import Response
from rest_framework            import status
from .models                   import Alert, UserLocation, Ambulance, TrafficSignal
from .serializers              import (
    AlertSerializer, UserLocationSerializer,
    AmbulanceSerializer, TrafficSignalSerializer
)


# ── ALERTS ──────────────────────────────────────────────

@api_view(['GET', 'POST'])
def alerts_list(request):
    if request.method == 'GET':
        alerts = Alert.objects.all().order_by('-created_at')
        return Response(AlertSerializer(alerts, many=True).data)

    if request.method == 'POST':
        serializer = AlertSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def alerts_clear(request):
    Alert.objects.all().delete()
    return Response({'message': 'All alerts cleared'})


# ── USER LOCATIONS ───────────────────────────────────────

@api_view(['GET'])
def users_list(request):
    users = UserLocation.objects.all()
    return Response(UserLocationSerializer(users, many=True).data)


@api_view(['POST'])
def users_update(request):
    user_id = request.data.get('user_id')
    try:
        user = UserLocation.objects.get(user_id=user_id)
        serializer = UserLocationSerializer(user, data=request.data, partial=True)
    except UserLocation.DoesNotExist:
        serializer = UserLocationSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ── AMBULANCE ────────────────────────────────────────────

@api_view(['GET'])
def ambulance_status(request):
    # Always work with the first ambulance record
    ambulance, _ = Ambulance.objects.get_or_create(id=1)
    return Response(AmbulanceSerializer(ambulance).data)


@api_view(['POST'])
def ambulance_toggle(request):
    ambulance, _ = Ambulance.objects.get_or_create(id=1)
    ambulance.is_active  = not ambulance.is_active
    ambulance.position_x = 0
    ambulance.save()
    return Response(AmbulanceSerializer(ambulance).data)


@api_view(['POST'])
def ambulance_position(request):
    ambulance, _ = Ambulance.objects.get_or_create(id=1)
    ambulance.position_x = request.data.get('position', 0)
    ambulance.save()
    return Response(AmbulanceSerializer(ambulance).data)


# ── TRAFFIC SIGNALS ──────────────────────────────────────

@api_view(['GET'])
def signals_list(request):
    signals = TrafficSignal.objects.all()
    return Response(TrafficSignalSerializer(signals, many=True).data)


@api_view(['POST'])
def signal_update(request):
    signal_id = request.data.get('signal_id')
    signal, _ = TrafficSignal.objects.get_or_create(
        signal_id=signal_id,
        defaults={'location': f'Intersection {signal_id}'}
    )
    signal.state = request.data.get('state', 'red')
    signal.save()
    return Response(TrafficSignalSerializer(signal).data)
