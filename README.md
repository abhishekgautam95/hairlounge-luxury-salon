# HAIRLOUNGE — THE LUXURY SALON

A dark obsidian-navy (`#0B0F17` → `#111827`) and brushed champagne-gold (`#E6C48A`, `#C99E5F`) 3D glassmorphic editorial website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Pages
- `/` — Home (Asymmetric 3D parallax Hero, 4-card Signature Services switcher, Master Stylists & Trust Strip, `@hairloungesalon` lookbook teaser)
- `/services` — Services & Pricing (Category filter tabs, live search, deep-link `Book Now` → `/booking?service=<id>`)
- `/stylists` — Our Stylists (Editorial profiles, specialties, deep-link `Book Stylist` → `/booking?stylist=<id>`)
- `/bridal` — Bridal Lounge (Tiered luxury packages, preparation timeline, inline consultation form with validation & confirmation)
- `/gallery` — Gallery & Lookbook (Filterable masonry grid, keyboard-accessible lightbox with `@hairloungesalon` links)
- `/booking` — Online Booking (4-step interactive flow, sticky Booking Summary, reference ID, `.ics` calendar download, WhatsApp summary link)
- `/about` — About Us & Contact (Brand story, sanctuary highlights, branch address/hours, map embed slot, direct concierge links)

## Data-Driven Config (`src/data/*.ts`)
Swap real photos, pricing, phone, WhatsApp, address, and Instagram links without touching UI components:
- `src/data/site.ts` — Brand name, phone, email, WhatsApp, address, hours, map embed URL, trust pillars, sanctuary highlights
- `src/data/services.ts` — Categories, 4 signature showcase items, full service catalog & prices
- `src/data/stylists.ts` — Team portraits, roles, specialties, quotes
- `src/data/bridal.ts` — Tiered bridal packages & preparation timeline
- `src/data/gallery.ts` — Filterable lookbook items & Instagram post permalinks

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm start
```
