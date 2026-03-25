from django.db import models

# ── Alert Model ─────────────────────────────────────────
class Alert(models.Model):
    ALERT_TYPES = [
        ('police',    'Police Alert'),
        ('emergency', 'Emergency'),
        ('accident',  'Accident'),
        ('crowd',     'Crowd Detection'),
    ]

    type      = models.CharField(max_length=20, choices=ALERT_TYPES)
    message   = models.TextField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.type} — {self.message[:40]}"


# ── User Location Model ─────────────────────────────────
class UserLocation(models.Model):
    user_id    = models.IntegerField(unique=True)
    latitude   = models.FloatField()
    longitude  = models.FloatField()
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"User {self.user_id} at ({self.latitude}, {self.longitude})"


# ── Ambulance Model ─────────────────────────────────────
class Ambulance(models.Model):
    is_active  = models.BooleanField(default=False)
    position_x = models.FloatField(default=0)   # % across map
    route      = models.CharField(max_length=100, default='Main Street')
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Ambulance — active: {self.is_active}, pos: {self.position_x}%"


# ── Traffic Signal Model ────────────────────────────────
class TrafficSignal(models.Model):
    SIGNAL_STATES = [
        ('red',   'Red'),
        ('amber', 'Amber'),
        ('green', 'Green'),
    ]

    signal_id  = models.IntegerField(unique=True)
    state      = models.CharField(max_length=10, choices=SIGNAL_STATES, default='red')
    location   = models.CharField(max_length=100)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Signal {self.signal_id} — {self.state}"

class TrafficUser(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name