# Huurbaken

Huurbaken is a fictional Dutch company that buys tenanted homes and buildings directly from their
owners. This repository contains the complete marketing site, a bilingual (Dutch / English) content
layer, a lead capture API and a small admin dashboard for following up the leads.

The single goal of the site is to get property owners to leave their details so Huurbaken can contact
them. Every page ends with the same route: **Vraag een bod aan / Request an offer**.

The home page also shows the live property portfolio: visitors can filter by type and city, select a
property, and carry that choice into the request form, where it is stored with the lead. Properties and
their photos are managed from the admin dashboard.

> Huurbaken is a fictional company created for a demonstration assignment. Addresses, phone numbers,
> Chamber of Commerce numbers, testimonials, figures and team members are invented. No rights can be
> derived from the content.

---

## Brand identity

### Logo

| File | Use |
| --- | --- |
| [`public/logo/huurbaken-logo.svg`](public/logo/huurbaken-logo.svg) | Primary horizontal lockup (mark + wordmark) |
| [`public/logo/huurbaken-mark.svg`](public/logo/huurbaken-mark.svg) | Square mark for avatars, app icons, social |
| [`public/favicon.svg`](public/favicon.svg) | Favicon (also served from `src/app/icon.svg`) |

**The mark.** A rounded square in deep forest green holds a house silhouette drawn in cream, with a
clay-coloured door and two clay beacon arcs above the roofline. The arcs make the "baken" (beacon)
in the name literal: a fixed point that stays visible, the way the tenant stays in the home. The door
is the only warm element inside the house — the tenant is not an afterthought, they are the point.

The wordmark is set in Manrope ExtraBold, tight tracking, deep ink green.

### Palette

| Token | Hex | Role |
| --- | --- | --- |
| Ink | `#0B2620` | Headlines, primary text |
| Forest | `#10382F` | Logo mark, dark sections, primary buttons |
| Pine | `#1B5C4A` | Secondary green, icons, hover states |
| Sage | `#7E9C8B` | Muted green for borders and placeholders |
| Sand | `#F2EBDD` | Section backgrounds, chips |
| Cream | `#FBF7F0` | Page background |
| Clay | `#B96A3D` | Accent, eyebrows, links, the door in the mark |
| Clay soft | `#E9B18B` | Accent on dark backgrounds |
| Line | `#E4DCCD` | Hairlines and card borders |

Deep green reads as steady, solvent and long-term — the qualities you want in the party that takes over
your tenancy. Clay is the warmth of a home and the only saturated colour on the page, so it always means
"this is a next step for you". The palette is defined once in [`tailwind.config.ts`](tailwind.config.ts).

### Typography

| Family | Weights | Where | Why |
| --- | --- | --- | --- |
| **Manrope** | 400 – 800 | Headlines, figures, logo wordmark | A modern geometric sans with tight, confident letterforms. It reads as proptech rather than notary, and the extra weights carry the large hero headline. |
| **Inter** | variable | Body, forms, navigation, admin | Neutral, very legible at small sizes, excellent for numbers and form fields. |

Both are self-hosted at build time through `next/font/google` — no third-party font requests at runtime.

### Design direction

The landing page follows the structure of a modern proptech marketplace — full-bleed hero photography, a
floating quick-start bar overlapping the image, a four-point feature strip, a card grid of recent purchases
with status badges and price chips, and a two-column story block with a floating figure — but every element is
rendered in Huurbaken's forest/clay identity and every piece of copy is about buying tenanted property. No
layout, colour, logo, image or sentence was taken from an existing site.

---

## What is in the site

| Route | Purpose |
| --- | --- |
| `/nl`, `/en` | Home: proposition, why tenanted homes stall, our approach, process, property types, testimonials, FAQ preview, lead form |
| `/nl/how-it-works` | Full five-step process, timeline, what documents we need, when we are *not* the right party |
| `/nl/about` | Origin story, values, figures, team |
| `/nl/faq` | Twelve questions about tenants, costs, leasehold, associations and timing (with `FAQPage` structured data) |
| `/nl/contact` | Lead form and direct contact details |
| `/nl/thank-you` | Confirmation with the lead reference, shown after a successful submission |
| `/nl/privacy`, `/nl/terms` | Privacy statement and terms |
| `/admin` | Lead dashboard (login required) |
| `/admin/login` | Admin login |
| `/admin/leads/[id]` | Lead detail, chosen property, status change, delete |
| `/admin/properties` | Property portfolio with images, statuses, edit and delete |
| `/admin/properties/new` | Add a property, including picking its photo |
| `/admin/properties/[id]` | Edit or delete a property |
| `/admin/leads.csv` | Authenticated CSV export |
| `/api/leads` | JSON endpoint used by the form |
| `/sitemap.xml`, `/robots.txt` | Bilingual sitemap and crawler rules (admin and API excluded) |

`/` redirects to `/nl`; unprefixed paths such as `/about` redirect to their Dutch equivalent. Every page
exists in both languages, and the language switch keeps you on the same page (e.g. `/nl/faq` → `/en/faq`).

## Tech stack

- **Next.js 15** (App Router, React 19, server components and server actions)
- **TypeScript** in strict mode
- **Tailwind CSS 3** with the brand tokens above
- **Prisma 6 + SQLite** for leads and the admin account
- **bcryptjs** for the admin password hash, a signed HMAC cookie for the session
- No UI component library: every component is local and styled with the tokens

## Getting started

Requires Node 20 or newer.

```bash
npm install
cp .env.example .env        # already present in this checkout for local use
npm run setup               # prisma generate + db push + seed admin and demo leads
npm run dev                 # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

### Environment

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | SQLite file, `file:./dev.db` by default (relative to `prisma/`) |
| `SESSION_SECRET` | HMAC key for the admin session cookie — set a long random value in production |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Used once by the seed to create the admin account (`admin` / `123456`) |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical URLs, Open Graph, sitemap and robots |

### Admin dashboard

- URL: `/admin` (redirects to `/admin/login` when signed out)
- Credentials: **admin / 123456**
- Session: 8 hours, `httpOnly`, signed with `SESSION_SECRET`; login is rate-limited per IP
- The dashboard lists every lead, filters by status and free text, changes status inline, shows the full
  request and the chosen property on a detail page, deletes requests and exports all leads as CSV
- `/admin/properties` manages the portfolio shown on the home page: add or edit a property, pick one of the
  site photos, set its status and featured flag, or delete it. Changes revalidate both language home pages

The SQLite file (`prisma/dev.db`) is ignored by Git; `npm run setup` recreates and seeds it.

## Data model

```prisma
model Property {
  id           Int      @id @default(autoincrement())
  slug         String   @unique
  title        String
  address      String
  city         String
  postalCode   String?
  propertyType String   @default("house")
  units        Int      @default(1)
  price        Int
  rent         Int?
  image        String
  status       String   @default("available") // available | under-offer | sold
  featured     Boolean  @default(false)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model Lead {
  id           Int      @id @default(autoincrement())
  name         String
  email        String
  phone        String
  street       String?
  city         String
  postalCode   String
  propertyType String   // house | apartment | multi | commercial | other
  units        Int      @default(1)
  occupancy    String   // rented | partly-rented | vacant | ending
  monthlyRent  Int?
  askingPrice  Int?
  message       String?
  propertySlug  String?
  propertyTitle String?
  consent       Boolean  @default(false)
  locale       String   // nl | en
  status       String   // new | contacted | qualified | closed
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model AdminUser {
  id           Int      @id @default(autoincrement())
  username     String   @unique
  passwordHash String
}
```

## Form handling

`POST /api/leads` validates every field server-side (never trusting the browser), strips unknown
input, caps lengths, enforces a Dutch postcode pattern and a consent flag, and rejects requests that fill
the hidden honeypot field. Submissions are rate-limited per IP. Valid requests are stored and answered
with a reference such as `HB-00042`, which the confirmation page shows back to the owner.

Client-side validation mirrors the server rules for instant feedback, and any field the server rejects is
mapped back to the matching message in the current language.

## Project structure

```
prisma/
  schema.prisma          Lead and AdminUser models
  seed.mjs               Admin account + five demo leads
src/
  app/
    (site)/[locale]/     Public bilingual site (its own root layout for lang="nl"/"en")
    (admin)/admin/       Admin login, dashboard, detail, CSV export
    api/leads/route.ts   Lead intake
    sitemap.ts, robots.ts
    icon.svg             Favicon
  components/            Header, Footer, LeadForm, FaqList, Logo, icons, CtaBand, PageHero
  i18n/                  Locale config, Dutch dictionary, English dictionary
  lib/                   Prisma client, auth, lead validation, formatting, SEO helper
```

## Deployment

The site is a standard Next.js app. SQLite needs a writable, persistent filesystem, which rules out
read-only serverless targets.

**Railway / Render / Fly.io / a VPS (persistent disk)** — recommended for this repository:

1. Push the repository and create a service from it.
2. Add a persistent volume mounted at `/data` and set `DATABASE_URL="file:/data/huurbaken.db"`.
3. Set `SESSION_SECRET`, `ADMIN_PASSWORD` and `NEXT_PUBLIC_SITE_URL` (the HTTPS origin).
4. Build: `npm ci && npm run build`; start: `npm run start`; run `npx prisma db push` and `npm run db:seed`
   once on the volume (or as a release command).

**Vercel** — works for the pages, but requires swapping SQLite for a hosted database first:

1. Create a Postgres database (Neon, Supabase or Vercel Postgres).
2. Change `provider` in `prisma/schema.prisma` to `postgresql` and set `DATABASE_URL`.
3. Run `npx prisma migrate deploy` (create the initial migration with
   `npx prisma migrate dev --name init` while the database is reachable).
4. Set `SESSION_SECRET`, `ADMIN_PASSWORD` and `NEXT_PUBLIC_SITE_URL` in the project settings, then deploy.

## Licence and credits

Written for a fictional brief; no third-party site, name, logo or copy was reused. The architecture
photography in `public/images` was generated for this project. Libraries are used under their respective
open-source licences.

## API (modular backend)

The backend lives in `src/server` and is split per module. Each module has the same four files:

```
src/server/http.ts                     JSON envelopes, pagination + body helpers
src/server/rate-limit.ts               in-memory fixed-window limiter
src/server/modules/<module>/<module>.schema.ts      parsing + validation
src/server/modules/<module>/<module>.service.ts     Prisma queries (pagination)
src/server/modules/<module>/<module>.controller.ts  HTTP handlers
src/server/modules/<module>/<module>.routes.ts      route map
```

Modules: `leads`, `properties`, `auth`. The App Router files under `src/app/api/v1/**` only re-export the route map, so every endpoint can be consumed by any client.

### Pagination

List endpoints accept `?page=` and `?perPage=` (default 10, max 50) and answer:

```json
{
  "ok": true,
  "data": [],
  "pagination": { "page": 1, "perPage": 10, "total": 0, "totalPages": 1, "hasNext": false, "hasPrev": false }
}
```

### Endpoints

| Method | Route | Auth | Notes |
| --- | --- | --- | --- |
| POST | `/api/v1/auth/login` | public | JSON `{ username, password }`, sets `hb_admin` cookie, rate limited |
| GET | `/api/v1/auth/session` | admin | current session |
| DELETE | `/api/v1/auth/session` | admin | logout |
| POST | `/api/v1/leads` | public | lead form (honeypot + per-IP limit), returns `{ ok, data: { reference } }` |
| GET | `/api/v1/leads?page=&perPage=&status=&q=` | admin | paginated leads |
| GET/PATCH/DELETE | `/api/v1/leads/:id` | admin | lead detail, `{ status }` update, delete |
| GET | `/api/v1/properties?page=&perPage=&type=&city=&status=` | public | paginated portfolio (sold hidden unless signed in) |
| POST | `/api/v1/properties` | admin | create property |
| GET/PATCH/DELETE | `/api/v1/properties/:id` | admin | detail, partial update, delete |

`POST /api/leads` stays as a compatibility alias of `POST /api/v1/leads`.

## Deploy (single app + single container)

Frontend and backend ship together: one Next.js process serves the pages and `/api/**`.

```bash
# local production check
npm ci
npm run setup     # prisma generate + db push + seed
npm run build
npm run start     # http://localhost:3000
```

Docker (the image runs `prisma db push` and the seed once, then `next start`):

```bash
docker build -t huurbaken .
docker run -p 3000:3000 -e DATABASE_URL="file:./dev.db" \
  -e SESSION_SECRET="change-me" -e ADMIN_USERNAME=admin -e ADMIN_PASSWORD=123456 \
  -e NEXT_PUBLIC_SITE_URL="https://your-domain.example" huurbaken
```

Mount a volume on `/app/prisma` to keep the SQLite database between deploys. Any Node 22 host (Render, Railway, Fly.io, a VPS) can run the same commands without Docker; only `NEXT_PUBLIC_SITE_URL` (canonical URLs) and a strong `SESSION_SECRET` need changing.

## Admin panel

`/admin` is protected by `hb_admin` (HMAC signed cookie, 8h, bcrypt password, rate limited login). The panel has:

- a sidebar shell (desktop sidebar + mobile drawer) with Leads, Properties, Website and logout;
- an NL/EN switch in the sidebar and on the login screen (`hb_admin_lang` cookie, dictionary in `src/i18n/admin.ts`);
- paginated lead table with search, status filter, language column and CSV export;
- paginated property portfolio with images, status chips, create/edit forms and delete;
- a side-by-side property picker that stores the chosen property on the lead.
