# Driver On Call Agency — New Website

This is a fresh full-stack project. The old Django website in the parent folder was not modified.

## What is running now

- Frontend: http://localhost:5173
- Backend API: http://127.0.0.1:8001/api
- Django admin: http://127.0.0.1:8001/admin/

The API port is 8001 because port 8000 is already in use by the old project. Nothing was changed in the old project.

## Folder structure

- `frontend/` — React + Vite website
- `backend/` — Django + Django REST Framework API

## Start the frontend again

Open VS Code Terminal in `new-driver-on-call/frontend` and run:

```powershell
npm install
npm run dev
```

Then open http://localhost:5173.

If port 5173 is busy, Vite will show another port in the terminal. Use that port.

## Start the backend again

Open VS Code Terminal in `new-driver-on-call/backend` and run:

```powershell
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8001
```

Then open http://127.0.0.1:8001/api/site-settings/ — you should see JSON.

If the backend says "port already in use", choose another port, for example 8002, and update `VITE_API_BASE_URL` in the frontend `.env` file.

## Environment variables

Copy `.env.example` to `.env` in each folder and edit as needed.

Frontend `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8001/api
```

Backend `backend/.env`:

```env
SECRET_KEY=replace-with-a-long-random-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
DATABASE_URL=sqlite:///db.sqlite3
```

For PostgreSQL later, set `DATABASE_URL` like this:

```env
DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/DATABASE_NAME
```

Never put real passwords in `.env.example`.

## Create a new admin user

```powershell
.\.venv\Scripts\python.exe manage.py createsuperuser
```

Use the same username and password at http://127.0.0.1:8001/admin/ and in the website admin dashboard at http://localhost:5173/admin.

## Database setup

The new project uses its own `backend/db.sqlite3` for local development. It does not use the old website database.

After changing any model file, run:

```powershell
.\.venv\Scripts\python.exe manage.py makemigrations
.\.venv\Scripts\python.exe manage.py migrate
```

## Placeholder information

Phone number, email, address and WhatsApp number are clearly marked placeholders. Replace them in the admin dashboard under Site Settings before launch.

Car rental prices on the public website are labelled sample/demo data until real vehicles and prices are added by the admin.

## Production build

```powershell
cd frontend
npm run build
```

The build output goes to `frontend/dist`.
