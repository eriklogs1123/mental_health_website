# SerenityPath

Patient-directed mental health platform with two care pathways: **AI emotional support** (Google Gemini, Groq fallback) and **telepsychiatry appointments**. Patients and doctors use the portal; admins manage crisis alerts, users, and reports.

The UI is branded **SerenityPath** and is available in **English** and **Myanmar**.

```
mental_health_web/          Next.js 16 frontend  →  http://localhost:3006
mental_health_api/          Laravel 13 REST API  →  http://127.0.0.1:8000/api
```

## Features

- Role-based access: `patient`, `doctor`, `admin`
- Patient / doctor portal: dashboard, therapists, appointments, AI companion, resources, profile
- Appointment booking against doctor availability (video-room metadata)
- AI chat with crisis keyword detection and admin triage
- Educational library and referral contacts (hotlines, clinics)
- Admin console: crisis queue, appointments, patients, doctors, reports, settings
- English / Myanmar language switcher
- Usage logging for platform reports

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16 (App Router), React 19, TypeScript |
| UI | Tailwind CSS v4, shadcn-style components, Framer Motion |
| Frontend data | TanStack React Query, Axios, Zustand, react-hook-form, Zod |
| i18n | i18next (`en`, `my`) |
| Backend | Laravel 13, PHP 8.3+ |
| Database | MySQL (recommended) or SQLite |
| Auth | Bearer API tokens (cookie-protected routes on the web app) |
| AI | Google Gemini, Groq fallback |
| API architecture | Controllers → Services → Repositories |

## Requirements

- PHP 8.3+ and Composer
- Node.js 20+
- MySQL 8+ **or** SQLite
- Optional: Gemini and/or Groq API keys for live AI replies

## Quick start

Run the API first, then the frontend.

### 1. API (`mental_health_api`)

```bash
cd mental_health_api
composer install
cp .env.example .env
php artisan key:generate
```

**SQLite** (default in `.env.example`):

```env
DB_CONNECTION=sqlite
```

**MySQL:**

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=mental_health_db
DB_USERNAME=root
DB_PASSWORD=
```

AI and CORS (Next.js runs on port **3006**):

```env
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000,http://localhost:3006,http://127.0.0.1:3006

# Optional — without keys the API returns a safe local fallback reply
GEMINI_API_KEY=your_google_gemini_key
GEMINI_MODEL=gemini-2.5-flash
# GEMINI_HTTP_PROXY=http://127.0.0.1:7890

GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-20b
AI_PROVIDERS=gemini,groq

# Windows/XAMPP if AI calls fail with cURL error 60
# SSL_CERT_FILE=C:\xampp\apache\bin\curl-ca-bundle.crt
```

```bash
php artisan migrate:fresh --seed
php artisan serve
```

API base URL: `http://127.0.0.1:8000/api`  
Health check: `GET /api/health`

Restart `php artisan serve` after changing `.env`.

### 2. Frontend (`mental_health_web`)

```bash
cd mental_health_web
npm install
```

Create `.env.local`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api
```

```bash
npm run dev
```

Open [http://localhost:3006](http://localhost:3006). The home page redirects to `/login`.

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server on port 3006 |
| `npm run build` | Production build |
| `npm start` | Serve production build on port 3006 |
| `npm run lint` | ESLint |

## Demo accounts

Password for every account: `password`

| Role | Email | Notes |
|------|-------|-------|
| Admin | `admin@mentalhealth.local` | Full admin console |
| Doctor | `dr.smith@mentalhealth.local` | Verified |
| Doctor | `dr.aung@mentalhealth.local` | Verified |
| Doctor | `dr.thiri@mentalhealth.local` | Verified |
| Doctor | `dr.win@mentalhealth.local` | Verified |
| Doctor | `dr.hnin@mentalhealth.local` | Unverified |
| Patient | `patient@example.com` | |
| Patient | `su.myat@example.com` | |
| Patient | `ko.min@example.com` | |
| Patient | `aye.chan@example.com` | |
| Patient | `nilar@example.com` | |
| Patient | `zaw.htet@example.com` | Inactive |

## Frontend routes

Middleware sends unauthenticated users to `/login`. Non-admins cannot open `/admin/*`. Admins who hit `/login` go to `/admin/dashboard`.

### Public

| Route | Description |
|-------|-------------|
| `/` | Redirects to login (or dashboard if signed in) |
| `/login` | Sign in |

### Portal (patient / doctor)

| Route | Description |
|-------|-------------|
| `/dashboard` | Home |
| `/dashboard/therapists` | Browse verified doctors |
| `/dashboard/appointments` | My sessions |
| `/dashboard/appointments/book` | Book a session |
| `/dashboard/ai-companion` | AI support chat |
| `/dashboard/resources` | Educational library |
| `/dashboard/crisis` | Crisis help / referrals |
| `/dashboard/profile` | Profile and password |

### Admin

| Route | Description |
|-------|-------------|
| `/admin/dashboard` | Overview |
| `/admin/crisis-alerts` | Crisis triage queue |
| `/admin/appointments` | Appointments |
| `/admin/patients` | Patients |
| `/admin/doctors` | Doctors, verification, availability |
| `/admin/reports` | Usage reports |
| `/admin/settings` | Language and API info |
| `/admin/users` | Users |

Axios (`mental_health_web/api/api.ts`) attaches the Bearer token from Zustand. A 401/419 response clears the session.

## Authentication (API)

Send the token on protected routes:

```
Authorization: Bearer {token}
```

Register as `patient` or `doctor`. Doctors must include `license_number` and `specialization`. Admins are created via seed or admin APIs, not public registration.

## API endpoints

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Service health check |
| POST | `/api/auth/register` | Register patient or doctor |
| POST | `/api/auth/login` | Login, returns Bearer token |
| GET | `/api/doctors` | List verified doctors |
| GET | `/api/doctors/{id}` | Doctor detail |
| GET | `/api/doctors/{id}/available-slots` | Bookable time slots |
| GET | `/api/resources` | Educational library |
| GET | `/api/resources/{slug}` | Resource detail |
| GET | `/api/referrals` | Hotlines and clinics |

### Authenticated

| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/logout` | Any | Revoke tokens |
| GET | `/api/auth/me` | Any | Current user |
| PATCH | `/api/auth/profile` | Any | Update profile |
| GET | `/api/appointments` | Any | List appointments |
| POST | `/api/appointments` | Patient | Book a session |
| PATCH | `/api/appointments/{id}/status` | Any | Update status |
| GET | `/api/ai-chat/sessions` | Patient | List chat sessions |
| POST | `/api/ai-chat/sessions` | Patient | Start a session |
| GET | `/api/ai-chat/sessions/{id}` | Patient | Session + messages |
| POST | `/api/ai-chat/sessions/{id}/messages` | Patient | Send message (AI + crisis triage) |
| POST | `/api/ai-chat/sessions/{id}/end` | Patient | End session |
| POST | `/api/feedback` | Any | Submit survey |

Appointment statuses: `pending`, `confirmed`, `in_progress`, `completed`, `cancelled`, `no_show`.

### Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/crisis-alerts` | Crisis triage queue |
| PATCH | `/api/admin/crisis-alerts/{id}` | Update alert status / notes |
| GET | `/api/admin/patients` | List patients |
| GET | `/api/admin/patients/{id}` | Patient detail |
| GET | `/api/admin/reports` | Usage / platform summary |
| GET | `/api/admin/doctors` | List all doctors |
| POST | `/api/admin/doctors` | Create doctor |
| GET | `/api/admin/doctors/{id}` | Doctor detail |
| PATCH | `/api/admin/doctors/{id}` | Update doctor |
| PATCH | `/api/admin/doctors/{id}/verify` | Verify / unverify |
| GET/POST | `/api/admin/doctors/{id}/availability-slots` | Weekly availability |
| PATCH/DELETE | `/api/admin/doctors/{id}/availability-slots/{slot}` | Update / remove slot |
| GET/POST | `/api/admin/doctors/{id}/lunch-breaks` | Lunch breaks |
| PATCH/DELETE | `/api/admin/doctors/{id}/lunch-breaks/{id}` | Update / remove break |
| GET/POST | `/api/admin/resources` | Manage library |
| PATCH/DELETE | `/api/admin/resources/{id}` | Update / delete resource |

## Crisis detection

Incoming AI chat messages are scanned for high-risk phrases. Matches create a `crisis_alerts` row for admins and return a safety-oriented reply with referral guidance instead of a normal AI response.

Severities: `low`, `medium`, `high`, `critical`.

## Project layout

### Frontend (`mental_health_web`)

```
app/                 # App Router pages — (admin) and (portal) route groups
api/                 # Axios modules (auth, doctors, appointments, AI, admin)
actions/             # Server actions (auth cookies: mh_token, mh_role)
components/          # UI primitives, layout, portal, admin
hooks/               # React Query hooks and mutations
store/               # Zustand auth store
schema/              # Zod schemas
interface/           # TypeScript types
lib/                 # Utilities, menu config, route helpers
i18n/                # en.json / my.json
middleware.ts        # Cookie-based route protection
```

### Backend (`mental_health_api`)

```
app/
  Enums/                 # Roles, statuses, categories
  Helpers/ApiResponse.php
  Http/Controllers/Api/  # REST controllers
  Http/Middleware/       # Bearer auth + role checks
  Http/Requests/         # Form validation
  Http/Resources/        # JSON transformers
  Models/
  Repositories/          # Data access
  Services/              # Business logic (auth, AI, appointments, admin)
database/
  migrations/
  seeders/MentalHealthSeeder.php
docs/DATABASE_SCHEMA.md
routes/api.php
```

Database schema: `mental_health_api/docs/DATABASE_SCHEMA.md`

## Tests

```bash
cd mental_health_api
php artisan test
```

## Author

[eriklogs1123](https://github.com/eriklogs1123)
