import json
from channels.generic.websocket import AsyncWebsocketConsumer

class TrafficConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        # We'll call our group 'traffic_updates'
        self.group_name = "traffic_updates"

        # Join the group
        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):
        # Leave the group when the user closes the tab
        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )

    # This method receives messages from the group and sends them to the browser
    async def traffic_message(self, event):
        message = event['message']

        # Send message to WebSocket
        await self.send(text_data=json.dumps({
            'message': message
        }))