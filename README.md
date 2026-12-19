# Church Directory

Staff-only directory for church attendees and households. Built with Next.js, Postgres, and Vercel.

## What this includes

- Staff login
- People records: name, household, role, email, mobile, birthday, active/inactive
- Household records: shared address and home phone
- Searchable people and household lists
- Desktop and mobile layouts

## Local development

1. Start Postgres:

```bash
docker compose up -d
```

2. Copy environment variables:

```bash
copy .env.example .env.local
```

On macOS or Linux, use `cp .env.example .env.local`. Then set `BETTER_AUTH_SECRET` to a long random string.

3. Install, migrate, and seed:

```bash
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production notes

- Host the app on a church-owned Vercel project.
- Provision Neon Postgres from the Vercel Marketplace and set `DATABASE_URL`.
- Set `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` to the production domain.
- Do not use the development `admin` / `password` login in production.
