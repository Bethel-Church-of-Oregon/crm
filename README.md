# Church Directory

Staff-only directory for church attendees and households. Built with Next.js, Postgres, and Vercel.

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

Development login:

- Username: `admin`
- Password: `password`

Change this before real church data is stored.
