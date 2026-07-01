# Life By Numbers — Portfolio Website

Premium accounting portfolio with a public site, admin panel, and Supabase-powered reports system.

**Tech Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Supabase (DB + Storage + Auth) · Resend · Vercel

---

## Project Structure

```
life-by-numbers/
├── app/
│   ├── layout.tsx                   # Root layout (fonts, metadata, Toaster)
│   ├── page.tsx                     # Home page
│   ├── globals.css                  # Design tokens, base styles
│   ├── api/
│   │   ├── contact/route.ts         # Contact form → Supabase + Resend
│   │   ├── newsletter/route.ts      # Newsletter subscribe
│   │   └── reports/route.ts         # Public reports API
│   ├── reports/
│   │   ├── page.tsx                 # Public reports listing
│   │   └── [id]/page.tsx            # Report detail + PDF/Excel viewer
│   └── admin/
│       ├── layout.tsx               # Admin sidebar layout
│       ├── page.tsx                 # Admin dashboard
│       ├── login/page.tsx           # Admin login
│       └── reports/
│           ├── page.tsx             # Reports list (View/Edit/Delete)
│           ├── new/page.tsx         # Create report
│           └── [id]/edit/page.tsx   # Edit report
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ReportViewer.tsx             # PDF iframe + Excel table preview
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ValuesSection.tsx
│   │   └── ContactSection.tsx
│   ├── admin/
│   │   ├── AdminReportRow.tsx       # Table row with delete modal
│   │   └── ReportForm.tsx           # Create/edit form with file upload
│   └── ui/
│       ├── BotanicalIcon.tsx        # Gold leaf SVG logo mark
│       ├── Reveal.tsx               # Scroll-reveal wrapper
│       ├── useReveal.ts             # IntersectionObserver hook
│       └── WhatsAppFab.tsx          # Floating WhatsApp button
├── lib/
│   ├── supabase/
│   │   ├── client.ts                # Browser Supabase client
│   │   └── server.ts                # Server Supabase client (SSR)
│   └── resend.ts                    # Resend email utility
├── types/index.ts                   # Shared TypeScript types
├── middleware.ts                    # Admin route protection
├── supabase-schema.sql              # Run this in Supabase SQL Editor
├── tailwind.config.ts               # Design tokens
└── .env.local.example               # Environment variables template
```

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-schema.sql`
3. Go to **Storage → New Bucket**, create a bucket named `reports`, set it to **Public**
4. The SQL file also includes storage policies — run those in the SQL Editor too
5. Go to **Authentication → Users → Add User** to create your admin account

### 3. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in all values:

```bash
cp .env.local.example .env.local
```

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API → anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API → service_role key |
| `RESEND_API_KEY` | [resend.com](https://resend.com) → API Keys |
| `RESEND_FROM_EMAIL` | Your verified sender domain in Resend |
| `CONTACT_TO_EMAIL` | Where contact form submissions are delivered |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` (dev) or your domain (prod) |
| `NEXT_PUBLIC_WA_NUMBER` | WhatsApp number with country code, e.g. `+14155552671` |
| `NEXT_PUBLIC_WA_MESSAGE` | Pre-filled WhatsApp message |

### 4. Run the dev server

```bash
npm run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for the admin panel.

---

## Admin Panel

| Route | Description |
|---|---|
| `/admin/login` | Sign in with Supabase Auth |
| `/admin` | Dashboard with stats |
| `/admin/reports` | List all reports (View / Edit / Delete) |
| `/admin/reports/new` | Upload new PDF or Excel report |
| `/admin/reports/[id]/edit` | Edit report metadata or replace file |

All admin routes are protected by `middleware.ts` — unauthenticated users are redirected to `/admin/login`.

---

## Deploy to Vercel

1. Push to GitHub
2. Import the repo in [vercel.com/new](https://vercel.com/new)
3. Add all environment variables from `.env.local` in the Vercel dashboard (Settings → Environment Variables)
4. Deploy — Vercel detects Next.js automatically

**No secrets are committed** — all sensitive values are in `.env.local` (gitignored) and set via Vercel's environment variables UI.

---

## Customisation

- **Hero photo** — replace the Unsplash URL in `components/sections/HeroSection.tsx` with your own image (upload to `public/` or Supabase Storage)
- **Content** — projects, skills, values, and bio are all in their respective section components
- **Palette** — all colours are CSS custom properties in `app/globals.css` and `tailwind.config.ts`
- **Fonts** — swap `Cormorant_Garamond` / `Inter` in `app/layout.tsx` for any Google Fonts pair

---

## Design Credits

Design & Developed by [Nozentic Solutions](https://nozentic.com)
