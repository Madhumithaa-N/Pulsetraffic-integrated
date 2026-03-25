from django.urls import re_path
from . import consumers

websocket_urlpatterns = [
    # This maps the URL to your Consumer
    re_path(r'ws/traffic/$', consumers.TrafficConsumer.as_asgi()),
]