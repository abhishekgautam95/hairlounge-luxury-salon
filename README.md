# HAIRLOUNGE — THE LUXURY SALON

A dark obsidian-navy (`#0B0F17` → `#111827`) and brushed champagne-gold (`#E6C48A`, `#C99E5F`) 3D glassmorphic editorial website with a built-in **Node 24 SQLite backend**, live slot availability, and a protected **Admin Portal** built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Pages
- `/` — Home (Asymmetric 3D parallax Hero, 4-card Signature Services switcher, Master Stylists & Trust Strip, Before/After slider, Ritual Quiz, `@hairloungesalon` lookbook teaser)
- `/services` — Services & Pricing (Category filter tabs, live search, sort, deep-link `Book Now` → `/booking?service=<id>`)
- `/stylists` — Our Stylists (Editorial profiles, specialties, deep-link `Book Stylist` → `/booking?stylist=<id>`)
- `/bridal` — Bridal Lounge (Tiered luxury packages, preparation timeline, persisted consultation form)
- `/gallery` — Gallery & Lookbook (Filterable masonry grid, keyboard-accessible lightbox, interactive before/after comparisons)
- `/booking` — Online Booking (4-step interactive flow, live SQLite slot availability, server-computed pricing, `.ics` calendar download, WhatsApp summary link)
- `/gift-cards` — Digital Gift Cards (Live metallic voucher preview, `$25–$5,000` range, persisted orders)
- `/about` — About Us & Contact (Brand story, sanctuary highlights, branch address/hours, map embed, FAQ accordion)
- `/admin` — Protected Staff Portal (KPIs, manage Bookings / Bridal Inquiries / Gift Cards, status updates, delete, CSV export)

## Backend & Database
Uses Node.js built-in **`node:sqlite`** (`data/hairlounge.sqlite`, gitignored) — zero external database setup required. Tables and indexes are created automatically on first request.

### Public API Routes
- `GET /api/health` — Database health check
- `GET /api/availability?date=YYYY-MM-DD&stylistId=any|<id>` — Live slot availability (prevents double-booking)
- `POST /api/bookings` — Persist online or quick-book appointment (atomic availability check + server-side pricing)
- `POST /api/bridal` — Persist Bridal Suite consultation inquiry
- `POST /api/gift-cards` — Persist Digital Gift Card order

### Admin API Routes (Signed HTTP-only Cookie)
- `POST /api/admin/login` / `POST /api/admin/logout` / `GET /api/admin/me`
- `GET /api/admin/overview` — Stats + bookings, bridal inquiries, and gift cards
- `PATCH` / `DELETE /api/admin/bookings/[id]`
- `PATCH` / `DELETE /api/admin/bridal/[id]`
- `PATCH` / `DELETE /api/admin/gift-cards/[id]`

## Environment Variables
Copy `.env.example` to `.env.local` and set:
- `ADMIN_PASSWORD` — Password for `/admin`
- `SESSION_SECRET` — Random secret (16+ chars, 32+ recommended) for HMAC-SHA256 session cookies
- `DATABASE_PATH` *(optional)* — Custom SQLite file path

## Data-Driven Config (`src/data/*.ts`)
Swap real photos, pricing, phone, WhatsApp, address, and Instagram links without touching UI components:
- `src/data/site.ts` — Brand name, phone, email, WhatsApp, address, hours, map embed URL, trust pillars, sanctuary highlights
- `src/data/services.ts` — Categories, signature showcase items, full service catalog, add-ons & prices
- `src/data/stylists.ts` — Team portraits, roles, specialties, quotes
- `src/data/bridal.ts` — Tiered bridal packages & preparation timeline
- `src/data/gallery.ts` — Filterable lookbook items & Instagram post permalinks
- `src/data/faq.ts` — Frequently asked questions
- `src/data/testimonials.ts` — Client testimonials

## Run Locally
```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD & SESSION_SECRET
npm run dev
```

## Production Build
```bash
npm run build
npm start
```
