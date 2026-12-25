# AHUJA SPEAKERS — Architecture & Phase 2 Integration Guide

## 1. Phase 1 Architecture Overview (Production Frontend)

Phase 1 is a fast, static, mobile-first Next.js 16 (App Router) + Tailwind CSS 4 + TypeScript web application with zero backend dependencies, zero database overhead, and built-in English, Hindi, and Marathi support.

### Key Directories & Single Sources of Truth
- `src/config/business.ts` — Single source of truth for owner (`P. D. Ahuja`), phone/WhatsApp (`9890812880`), Maruti Shopping Complex address, shop hours (`10:00 AM – 8:00 PM`, Monday closed), Google Maps URLs, and domain.
- `src/data/assets.ts` — Centralized asset manifest.
  - Verified shopfront (`public/images/shop/storefront.jpg`), original visiting card (`public/images/brand/visiting-card.jpg`), 6 real diaphragm photos (`public/images/components/diaphragms/`), and studio hero DJ speakers (`public/images/hero/`).
  - **Swapping in new real photos**: Drop new images for **HM AUDIO** (`10"`, `12"`, `15"`) or **Crossover Networks / Drivers / Highs** into `public/images/` and replace the corresponding `null` slot in `src/data/assets.ts`. Components automatically switch from architectural schematics to real `<Image>` cards without code changes.
- `src/i18n/` — Strongly typed multilingual dictionaries (`en.ts`, `hi.ts`, `mr.ts`) + `LanguageContext.tsx` (persisted in `localStorage` and `ahuja_speakers_lang` cookie, synced to `<html lang>`).
  - Already includes complete `booking.*` field labels, photo upload guidance, booking statuses, and validation/success/error messages across all 3 languages.
- `src/modules/booking/` — Shared Phase 2 booking domain types (`types.ts`) and Phase 1 quick WhatsApp preview modal (`BookingPreviewModal.tsx`).
- `src/modules/anatomy/` — Phase 1 educational SVG cross-section preview (`AnatomyPreview.tsx`) with a dedicated `data-anatomy-stage="phase-2-r3f-slot"` mount point for Phase 2 Three.js / React Three Fiber.

---

## 2. Phase 2 — Online Speaker Repair Booking System

### Recommended Cost-Conscious Stack
- **Application & API**: Next.js Route Handlers (`src/app/api/bookings/*`, `src/app/api/availability/*`, `src/app/api/admin/*`) deployed on Vercel (or a single small VPS).
- **Database**: **PostgreSQL** (Neon or Supabase managed Postgres — generous free/low-cost tier, full ACID transactions).
- **Media Storage (Photos & Short Videos)**: **Cloudflare R2** (S3-compatible, zero egress fees, low storage cost) using short-lived presigned PUT URLs directly from the customer's phone browser + automatic lifecycle cleanup for abandoned/old uploads.
- **Background Jobs / Cron**: Vercel Cron or lightweight worker for:
  1. Expiring unsubmitted `slot_holds` every 5 minutes.
  2. Sending scheduled WhatsApp appointment reminders.
  3. Retrying failed WhatsApp notifications from `notification_outbox`.

### PostgreSQL Schema Blueprint

```sql
-- 1. Weekly schedule & configurable slot templates (Monday hard-closed by default)
CREATE TABLE availability_rules (
  id SERIAL PRIMARY KEY,
  day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 1 = Monday (is_open = false)
  is_open BOOLEAN NOT NULL DEFAULT true,
  slot_start TIME NOT NULL,
  slot_end TIME NOT NULL,
  max_bookings_per_slot SMALLINT NOT NULL DEFAULT 1
);

-- 2. Admin-managed blocked dates or specific blocked slots (holidays, festival rush)
CREATE TABLE blocked_slots (
  id SERIAL PRIMARY KEY,
  block_date DATE NOT NULL,
  slot_start TIME, -- NULL means entire day blocked
  slot_end TIME,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Core booking records (Source of Truth — independent of WhatsApp)
CREATE TYPE booking_status AS ENUM (
  'pending',
  'confirmed',
  'rescheduled',
  'declined',
  'cancelled',
  'completed'
);

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference VARCHAR(20) UNIQUE NOT NULL, -- e.g. AHJ-2026-0142
  status booking_status NOT NULL DEFAULT 'pending',
  service_type VARCHAR(40) NOT NULL,
  speaker_size VARCHAR(60) NOT NULL,             -- Supports ALL sizes + custom "Other"
  quantity SMALLINT NOT NULL CHECK (quantity >= 1),
  problem_description TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  slot_start TIME NOT NULL,
  slot_end TIME NOT NULL,
  customer_name VARCHAR(120) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,           -- Normalized +91XXXXXXXXXX
  locale VARCHAR(5) NOT NULL DEFAULT 'en',       -- 'en' | 'hi' | 'mr'
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Prevent double-booking of confirmed slots at the database level
CREATE UNIQUE INDEX uniq_confirmed_slot
  ON bookings (preferred_date, slot_start)
  WHERE status IN ('confirmed', 'rescheduled');

-- 4. Temporary slot holds (e.g. 10-minute TTL while customer uploads photos)
CREATE TABLE slot_holds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hold_date DATE NOT NULL,
  slot_start TIME NOT NULL,
  session_token VARCHAR(64) NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  UNIQUE (hold_date, slot_start)
);

-- 5. Uploaded speaker photographs & optional short video
CREATE TABLE booking_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  media_kind VARCHAR(10) NOT NULL CHECK (media_kind IN ('photo', 'video')),
  storage_key TEXT NOT NULL,
  mime_type VARCHAR(60) NOT NULL,
  size_bytes INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Decoupled WhatsApp notification outbox
CREATE TABLE notification_outbox (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  recipient_role VARCHAR(16) NOT NULL CHECK (recipient_role IN ('owner', 'customer')),
  recipient_phone VARCHAR(20) NOT NULL,
  template_name VARCHAR(80) NOT NULL,
  locale VARCHAR(5) NOT NULL DEFAULT 'en',
  payload JSONB NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'queued',  -- queued | sent | failed
  provider_message_id TEXT,
  attempts SMALLINT NOT NULL DEFAULT 0,
  last_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  sent_at TIMESTAMPTZ
);
```

### Concurrency & Clash Prevention Flow
1. **Available Slots Query (`GET /api/availability?date=YYYY-MM-DD`)**:
   - Rejects Mondays immediately with localized `booking.messages.mondayClosedError`.
   - Excludes any date/slot in `blocked_slots`, any active unexpired `slot_holds`, and any `confirmed` / `rescheduled` booking in `bookings`.
2. **Temporary Hold (`POST /api/availability/hold`)**:
   - Acquires a PostgreSQL transaction + `pg_advisory_xact_lock(hashtext(date || slot_start))`, deletes expired holds, checks no confirmed booking exists, and inserts a 10-minute `slot_holds` row.
3. **Booking Submission (`POST /api/bookings`)**:
   - Validates fields and Monday exclusion, creates the `bookings` row with `status = 'pending'` (NEVER auto-confirmed), attaches `booking_media`, releases the hold, writes an owner alert to `notification_outbox`, and returns the `bookingReference` (e.g. `AHJ-2026-0142`).
4. **Shop Confirmation (`POST /api/admin/bookings/[id]/confirm`)**:
   - Runs inside a serializable/locked PostgreSQL transaction. The `uniq_confirmed_slot` partial unique index guarantees zero double-booking even if two actions collide. Enqueues a customer confirmation notification in `notification_outbox`.

---

## 3. Phase 2 — Father-Friendly Mobile Admin Dashboard (`/admin`)

Designed specifically for **P. D. Ahuja** on his Android/iPhone browser (zero laptop required):

### Usability Principles
- **Simple, secure phone login**: WhatsApp OTP or Passkey / remembered secure device session (HttpOnly cookie) so he never has to type complex passwords.
- **Language toggle**: Full English / Hindi / Marathi switcher right in the admin top bar.
- **Four simple bottom tabs**:
  1. **Today** — Today's confirmed appointments sorted by time.
  2. **Pending** (with prominent numeric badge) — New booking requests awaiting manual approval.
  3. **Confirmed** — Upcoming confirmed bookings.
  4. **Availability** — Simple toggle calendar to block a date or specific time slots (Mondays pre-marked closed).
- **Booking Card Layout (Large 52px+ Touch Buttons)**:
  - Header: Booking reference (`AHJ-2026-0142`), status badge, requested date & time.
  - Customer: Name + 1-tap **Call** (`tel:`) + 1-tap **WhatsApp** (`https://wa.me/91...`) buttons.
  - Speaker Details: Size (e.g. `18"`, `Other: 21"`), Quantity, Problem note.
  - Media Strip: Horizontally scrollable photo thumbnails & video play button (tap to zoom full screen).
  - Primary Action Row: Big **Confirm** (green/slate), **Decline** (outlined), and **Reschedule** (opens simple date + open-slot picker).

---

## 4. Phase 2 — WhatsApp Business Platform Notifications

### Integration Architecture
- Use the **official Meta WhatsApp Cloud API** directly (lowest cost — pay only Meta's India utility template rates, ~₹0.12–₹0.15 per utility conversation) or an approved Indian BSP (AiSensy, Interakt, Wati) if visual template management is preferred.
- **Database First Guarantee**: Every booking is committed to PostgreSQL *before* any WhatsApp API call runs. If Meta API returns a timeout or rate limit, the booking is already stored in PostgreSQL and visible in `/admin`, while `notification_outbox` automatically retries with exponential backoff.

### Pre-Approved Utility Templates (Register in EN, HI, MR)
1. **Owner Alert (`owner_new_booking_alert`)** → sent to `+91 98908 12880`:
   - Variables: Booking Reference, Customer Name, Phone, Speaker Size & Qty, Requested Date & Time, Direct deep link to `/admin/bookings/{id}` (shows photos & 1-tap Confirm/Decline).
2. **Customer Confirmed (`customer_booking_confirmed`)**:
   - Variables: Customer Name, Booking Reference, Confirmed Date & Time, Maruti Shopping Complex address.
3. **Customer Rescheduled (`customer_booking_rescheduled`)**:
   - Variables: Customer Name, Booking Reference, New Date & Time, shop phone `9890812880`.
4. **Customer Cancelled / Declined (`customer_booking_update`)**:
   - Variables: Customer Name, Booking Reference, polite message inviting them to call/WhatsApp for an alternate time.
5. **Appointment Reminder (`customer_booking_reminder`)**:
   - Sent morning-of or 2 hours before confirmed slot.

---

## 5. Phase 2 — The Anatomy of Sound (3D Interactive Upgrade)

- **Drop-in target**: `src/modules/anatomy/AnatomyPreview.tsx` (`data-anatomy-stage="phase-2-r3f-slot"`).
- **Recommended stack**: `three`, `@react-three/fiber`, `@react-three/drei` loaded via `next/dynamic({ ssr: false })` only when the section scrolls near the viewport (`IntersectionObserver`) so initial mobile bundle weight stays tiny.
- **Features**:
  - Realistically proportioned 3D DJ woofer assembly (GLTF or procedural geometry) with smooth exploded-view slider / scroll progression.
  - Raycast click/tap on **Dust Cap, Cone, Surround, Spider, Voice Coil, Basket, Magnet** tied directly to the existing `t.anatomy.calloutParts` EN/HI/MR translations.
  - Interactive **Scratch-to-Restore** before/after reconing mode + subtle animated acoustic wave rings (respecting `prefers-reduced-motion`).
  - Keep the educational disclaimer prominently attached so internal anatomy components are never confused with separate retail products.
