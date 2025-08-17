# Hire Ntsika — Portfolio (Next.js + Prisma + Tailwind)

A production-ready personal site with animations, a SQLite-backed backend for projects & contact messages, and a password-protected admin inbox.

## ✨ Features
- Next.js 14 (App Router) + TypeScript
- TailwindCSS styling with a modern gradient aesthetic
- Framer Motion animations and micro-interactions
- Prisma ORM + SQLite (easy local dev; can swap to Postgres later)
- API routes: `/api/projects`, `/api/contact`
- Admin dashboard at `/admin` (Basic Auth via `ADMIN_USER` / `ADMIN_PASS`)
- Seed script with sample projects
- Fully responsive and accessible

## 🚀 Quick Start (Local)

```bash
# 1) Install deps
pnpm i  # or npm i / yarn

# 2) Environment
cp .env.example .env

# 3) Init DB
npx prisma generate
npx prisma migrate dev --name init
pnpm seed  # or npm run seed

# 4) Run
pnpm dev  # open http://localhost:3000
```

Admin login when prompted on `/admin`: use the creds in `.env` (defaults in `.env.example`).

## 📨 Email (optional)
If you want email notifications on contact, add SMTP credentials in `.env` and integrate a mailer (e.g., `nodemailer`) inside `app/api/contact/route.ts`.

## ☁️ Deploy (Vercel)
- Create a new Vercel project.
- Set `DATABASE_URL` to `file:./dev.db` for preview or use a hosted DB in production (e.g., Neon/Postgres). If using SQLite on Vercel, use the `@vercel/postgres` or a file-based approach with `vercel/postgres` or switch provider in Prisma schema.
- Set `ADMIN_USER` and `ADMIN_PASS` as environment variables.
- Run `prisma generate` during build (handled by postinstall if you add it). For Postgres, update `schema.prisma` and run a migration.

## 🧭 Structure
```
app/
  api/
  admin/
  contact/
  projects/
components/
lib/
prisma/
public/
```

## 🛠️ Customize
- Update hero copy in `app/page.tsx`.
- Add/modify projects in Prisma via `prisma/seed.ts` or Prisma Studio (`npm run prisma:studio`).
- Tweak theme in `app/globals.css` and Tailwind config.

## 📄 License
MIT
