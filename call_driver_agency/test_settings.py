"""Local-only settings for isolated verification.

This module removes any inherited DATABASE_URL before loading the normal
non-database project settings, then forces Django's only database alias to an
in-memory SQLite database. It cannot target the project's db.sqlite3 or an
external database. All installed apps are treated as unmigrated so Django's
test setup can build a fresh schema from model metadata in memory, without
executing migration files.
"""

import os
from pathlib import Path

from django.core.exceptions import ImproperlyConfigured

# These process-local overrides keep the imported base settings in development
# mode and prevent even parsing a possibly supplied production DB URL.
os.environ['DJANGO_DEBUG'] = 'True'
os.environ['DJANGO_SECRET_KEY'] = 'test-only-not-for-production'
os.environ.pop('DATABASE_URL', None)

from .settings import *  # noqa: F403

# Replace the production/local default database configuration before Django
# initializes any application or opens a connection. No other aliases exist.
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': ':memory:',
        'TEST': {'NAME': ':memory:'},
        'CONN_MAX_AGE': 0,
        'OPTIONS': {'timeout': 5},
    },
}

# Verify this module cannot accidentally point tests at a file or network DB.
if (
    DATABASES['default']['ENGINE'] != 'django.db.backends.sqlite3'
    or DATABASES['default']['NAME'] != ':memory:'
    or len(DATABASES) != 1
):
    raise ImproperlyConfigured('Tests must use only an in-memory SQLite database.')

# Disable migration modules for every app in this test configuration. Django's
# test database setup may call its migrate command with run_syncdb enabled, but
# there are no migration modules to execute; tables are created from model
# definitions in the temporary in-memory database.
MIGRATION_MODULES = {
    'admin': None,
    'auth': None,
    'contenttypes': None,
    'sessions': None,
    'accounts': None,
    'drivers': None,
    'bookings': None,
    'services': None,
    'dashboard': None,
    'core': None,
}

DEBUG = True
SECRET_KEY = 'test-only-not-for-production'
ALLOWED_HOSTS = ['testserver', 'localhost', '127.0.0.1']

# Ensure project-local media paths are not accidentally exercised by tests.
MEDIA_ROOT = Path(BASE_DIR) / '.test-media'
