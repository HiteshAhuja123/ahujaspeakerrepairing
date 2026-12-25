# AHUJA SPEAKERS — Official Website (Phase 1)

Production-ready, mobile-first, multilingual website (**English, Hindi, Marathi**) for **AHUJA SPEAKERS** — established in 1990 in Ulhasnagar, Maharashtra, India.

## Tech Stack
- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript 5**
- **Tailwind CSS 4** (`@tailwindcss/turbopack`)
- **Typography**: `Sora` + `Manrope` (matched directly to sister brand `AHUJA MOBILES`) paired with `Noto Sans Devanagari` for native Hindi & Marathi rendering
- **Motion** (`motion/react`) with full `prefers-reduced-motion` support
- **Lucide Icons**

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Automated QA

```bash
npm run lint
npm run build
npx next start -p 3105
node scripts/qa.mjs
```

## Updating Content & Swapping New Real Photos
- **Business info, hours, address, Google Maps pin, domain**: Edit `src/config/business.ts`
- **Add real HM AUDIO or component photos**: Drop files into `public/images/` and point `src/data/assets.ts` to them
- **Edit English / Hindi / Marathi copy**: Update `src/i18n/en.ts`, `src/i18n/hi.ts`, `src/i18n/mr.ts`

## Phase 2 Architecture
See `docs/PHASE_2_ARCHITECTURE.md` for the complete blueprint covering:
- Concurrency-safe Online Speaker Repair Booking System (PostgreSQL + slot holds + manual shop confirmation)
- Father-Friendly Mobile Admin Dashboard (`/admin`)
- Official WhatsApp Business Platform Notifications (decoupled from DB)
- *The Anatomy of Sound* interactive 3D speaker experience
