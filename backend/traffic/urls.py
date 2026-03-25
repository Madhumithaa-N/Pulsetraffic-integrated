from django.urls import path
from . import views

urlpatterns = [
    path('alerts/',              views.alerts_view,    name='alerts-list'),
    path('zones/',               views.zones_view,     name='zones-list'),
    path('signals/',             views.signals_view,   name='signals-list'),
    path('events/',              views.events_view,    name='events-list'),
    path('dashboard/',           views.dashboard_view, name='dashboard'),
]