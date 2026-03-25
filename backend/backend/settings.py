from pathlib import Path
from dotenv import load_dotenv
import os

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = 'django-insecure-@d7m6$reks9te9&w^a$%qh%+)^c1hq)t**isa8(qbn)n*h(68+'

DEBUG = True

ALLOWED_HOSTS = ['*']

# ── Installed Apps ──────────────────────────────────────
INSTALLED_APPS = [

    'daphne',
    'channels',
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',       
    'corsheaders',          
    'traffic',              
]

CHANNEL_LAYERS = {
    "default": {
        "BACKEND": "channels.layers.InMemoryChannelLayer",
    },
}

# ── Middleware ──────────────────────────────────────────
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'backend.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [os.path.join(BASE_DIR, 'templates')],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

ASGI_APPLICATION = 'backend.asgi.application'

# ── Database (PostgreSQL) ───────────────────────────────
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'pulsetraffic',
        'USER': 'postgres',
        'PASSWORD': 'madhu@17',  
        'HOST': 'localhost',
        'PORT': '5432',
    }
}

# ── CORS (allow React frontend) ─────────────────────────
CORS_ALLOWED_ORIGINS = [
    'http://localhost:3000',  # React dev server
]

# ── REST Framework ──────────────────────────────────────
REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',  # open for now
    ]
}

# ── Static files ────────────────────────────────────────
STATIC_URL = '/static/'

STATIC_ROOT = BASE_DIR/'static'
STATICFILES_DIRS = [
    'pulsetraffic/static',
]

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'