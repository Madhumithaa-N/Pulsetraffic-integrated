from django.urls import path
from . import views

urlpatterns = [
    # Alerts
    path('alerts/',         views.alerts_list,  name='alerts-list'),
    path('alerts/clear/',   views.alerts_clear, name='alerts-clear'),

    # Users
    path('users/',          views.users_list,   name='users-list'),
    path('users/update/',   views.users_update, name='users-update'),

    # Ambulance
    path('ambulance/',          views.ambulance_status,   name='ambulance-status'),
    path('ambulance/toggle/',   views.ambulance_toggle,   name='ambulance-toggle'),
    path('ambulance/position/', views.ambulance_position, name='ambulance-position'),

    # Signals
    path('signals/',        views.signals_list,  name='signals-list'),
    path('signals/update/', views.signal_update, name='signal-update'),
]