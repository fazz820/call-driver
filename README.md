# Call Driver Agency

A Django application that connects customers with professional drivers. It supports customer and driver registration, booking management, driver dashboards, services, and an admin panel.

## Tech Stack

- Django 5.2
- Python 3.11+
- SQLite (local) / PostgreSQL (production)
- Bootstrap 5 (via CDN)
- Deployed on Vercel (serverless WSGI)

## Project Structure

```
call_driver_agency/
├── accounts/          # Custom user model, registration, login, profiles
├── bookings/          # Booking creation, assignment, status tracking
├── services/          # Service catalog and categories
├── drivers/           # Driver profiles, vehicles, driver dashboard
├── dashboard/         # Customer and admin dashboards
├── core/              # Home, about, contact pages + site settings
├── static/            # CSS, JS, images, videos
├── templates/         # Shared base template + per-app templates
├── call_driver_agency/  # Project settings, URLs, WSGI/ASGI entrypoints
├── manage.py
├── requirements.txt
└── vercel.json
```

## Local Development

When running commands through `manage.py`, the project loads `.env.local` and then `.env.production.local` if those files exist. Values already set in the process environment take precedence. This lets local commands use the same Neon `DATABASE_URL` Vercel has without committing it. Keep these files private; they are ignored by Git.

```bash
# 1. Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS / Linux

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run migrations and start the server
python manage.py migrate
python manage.py runserver
```

Open http://localhost:8000

### Optional: seed admin user

```bash
python manage.py createsuperuser
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, import the repository. Vercel auto-detects Django via `manage.py` and uses `call_driver_agency/wsgi.py` as the entrypoint.
3. Vercel automatically runs `collectstatic` during the build (because `STATIC_ROOT` is configured) and serves `/static/` from its CDN.
4. In **Vercel → Project → Settings → Environment Variables**, add these variables for the **Production** environment:

| Variable               | Value                                                              |
| ---------------------- | ------------------------------------------------------------------ |
| `DJANGO_SECRET_KEY`    | A long random string (e.g. from `python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"`) |
| `DJANGO_DEBUG`         | `False`                                                            |
| `DJANGO_ALLOWED_HOSTS` | Hostnames only, comma-separated, e.g. `your-app.vercel.app,driveroncall.online,www.driveroncall.online` |
| `CSRF_TRUSTED_ORIGINS` | Full HTTPS origins, comma-separated, e.g. `https://your-app.vercel.app,https://driveroncall.online,https://www.driveroncall.online` |
| `DATABASE_URL`         | The PostgreSQL connection string copied from your Neon project’s **Connect** page. Use the pooled connection string for Vercel. |

> Note: SQLite will not persist on Vercel's serverless infrastructure. Use the `DATABASE_URL` Postgres option in production.

Production settings require both `DJANGO_SECRET_KEY` and `DATABASE_URL`; production will fail to start rather than silently fall back to local SQLite.

> **Credential safety:** Database URLs contain passwords. Do not put one in source code or commit it to Git. A database password was shared in chat; rotate it in Neon, then add the new connection string to Vercel.

5. Apply migrations to the Neon database once. From PowerShell in the project folder, use a hidden prompt so the connection string is not echoed or saved in command history:

```bash
$secureUrl = Read-Host "Paste the Neon DATABASE_URL" -AsSecureString
$pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureUrl)
try {
    $env:DATABASE_URL = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
    python manage.py migrate
} finally {
    Remove-Item Env:\DATABASE_URL -ErrorAction SilentlyContinue
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
}
```

Run this after the virtual environment is activated. Confirm the command finishes successfully before relying on the production deployment.

6. After migrations finish successfully, redeploy the Vercel project. Repeat the migration step only when deploying code that adds new migrations.

### Important: file uploads

`MEDIA_ROOT` (`media/`) stores driver photos, license images, and service images/videos locally. On Vercel these uploads do not persist between requests. For production uploads, add a cloud storage backend such as Amazon S3, Cloudflare R2, or Cloudinary and wire it into Django's `STORAGES` settings.

## Notable configuration

- `AUTH_USER_MODEL = 'accounts.CustomUser'` — custom user with email login.
- `DATABASES` reads `DATABASE_URL` if present, otherwise falls back to a local SQLite file.
- `SECRET_KEY`, `ALLOWED_HOSTS`, `DEBUG`, and `CSRF_TRUSTED_ORIGINS` are all controlled via environment variables.
