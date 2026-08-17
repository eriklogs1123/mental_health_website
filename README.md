# Mental Health Web

Next.js frontend for the Laravel `mental_health_api`, structured like `inventory_POS_website`.

## Folder structure

```
app/                 # App Router pages (route groups: (admin), (portal))
api/                 # Axios API modules (auth, crisis, doctors, health)
components/          # UI + Providers + feature components
hooks/               # React Query hooks and mutations
store/               # Zustand stores (auth)
schema/              # Zod validation schemas
interface/           # Shared TypeScript types
lib/                 # Utilities and route helpers
i18n/                # i18next translations
actions/             # Server actions (auth cookies)
middleware.ts        # Route protection
```

## Environment

Create `.env.local`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api
```

In `mental_health_api`, allow the Next.js dev origin (port **3006**):

```bash
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000,http://localhost:3006,http://127.0.0.1:3006
```

After changing `.env`, restart the Laravel server (`php artisan serve` or your usual command).

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3006](http://localhost:3006).

## Routes

| Route | Description |
|-------|-------------|
| `/login` | Sign in |
| `/dashboard` | Patient / doctor portal |
| `/admin/dashboard` | Admin crisis alerts |

Demo credentials: `admin@mentalhealth.local` / `password`

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4 + shadcn-style UI primitives
- TanStack React Query + Zustand
- react-hook-form + Zod
- i18next + sonner
