# CAPTURE STUDIO — Complete Digital Photo Platform

**Capture Studio** is a production-oriented photography studio business website, studio management SaaS dashboard, and mobile-first private client album platform built with Next.js App Router, TypeScript, Tailwind CSS, Supabase, Google Drive API, Razorpay, and Resend.

**Studio Address:** Infront of Police Station, Gaindatola, Rajnandgaon, Chhattisgarh, India  
**Contact:** +91 9131537800 | +91 9993522453

---

## Key Features

- **Public Website (`/`, `/services`, `/portfolio`, `/contact`):** Luxury dark charcoal, warm white, and subtle gold aesthetic; 12 studio services with enquiry links; filterable portfolio with lightbox; validated contact form & WhatsApp CTA.
- **Admin Dashboard (`/admin/*`):**
  - Live database statistics (clients, events, albums, photos, pending selections, completed albums, storage usage, activity logs).
  - Full CRUD for Clients, Events, Albums (PIN-hashed with `bcryptjs`, expiry, download/selection toggles, watermark, max selection limit).
  - Multi-file drag-and-drop Photo Upload with retry, MIME/size validation, and storage abstraction (Google Drive or Supabase Storage).
  - Photo Selections review, Album Proof upload (PDF/images) & Approval tracking, QR Code Generator (PNG, SVG, printable Capture Studio QR card), Team Invitations, Subscriptions (Razorpay), and Settings.
- **Client Album Experience (`/album/[slug]`):**
  - PIN-protected access with server-side rate limiting.
  - Gallery Grid + Fullscreen Lightbox + Download (when enabled) + Share.
  - **Tinder-style Swipe Selection** (swipe right to select, left to skip, undo, live counter, immediate DB persistence, completion submission) + Grid Selection mode.
  - **Album Proof Review & Approval** (`Approved` / `Changes Requested` with comments).

---

## 1. Installation

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` with your credentials (see Environment Variables below).

---

## 2. Environment Variables (`.env.local`)

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase server-only `service_role` key (never expose to client) |
| `GOOGLE_CLIENT_ID` | Google Cloud OAuth 2.0 Client ID |
| `GOOGLE_CLIENT_SECRET` | Google Cloud OAuth 2.0 Client Secret |
| `GOOGLE_REDIRECT_URI` | e.g. `https://yourdomain.com/api/google-drive/callback` |
| `GOOGLE_DRIVE_ROOT_FOLDER_ID` | Optional root Drive folder ID |
| `RAZORPAY_KEY_ID` | Razorpay Key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay Webhook Secret |
| `RESEND_API_KEY` | Resend API key for transactional emails |
| `NEXT_PUBLIC_APP_URL` | Base URL (e.g. `http://localhost:3000` or production domain) |

---

## 3. Supabase Setup & Database Migrations

1. Create a new project in [Supabase](https://supabase.com).
2. Open **SQL Editor** and run `supabase/migrations/0001_initial_schema.sql`.
   - Creates all 17 normalized tables (`profiles`, `studios`, `studio_members`, `clients`, `events`, `albums`, `media`, `photo_selections`, `album_proofs`, `album_approvals`, `album_views`, `qr_codes`, `storage_connections`, `subscriptions`, `payments`, `notifications`, `activity_logs`), indexes, `updated_at` triggers, and strict Row Level Security (RLS) policies.
3. In **Storage**, create a private bucket named `capture-studio-media`.
4. Create your initial admin user in **Authentication -> Users**, then run `supabase/seed.sql` (updating the UUID if needed to match your Auth user ID).

---

## 4. Google Cloud OAuth & Google Drive API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com) and enable the **Google Drive API**.
2. Configure the **OAuth Consent Screen** and add `https://www.googleapis.com/auth/drive.file` and `https://www.googleapis.com/auth/userinfo.email` scopes.
3. Create **OAuth 2.0 Client ID (Web application)** and add your redirect URI:
   - Local: `http://localhost:3000/api/google-drive/callback`
   - Production: `https://yourdomain.com/api/google-drive/callback`
4. Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_REDIRECT_URI` in `.env.local`, then connect your studio Google account from `/admin/storage`.

---

## 5. Razorpay Setup

1. Create an account in [Razorpay Dashboard](https://dashboard.razorpay.com).
2. Generate API keys and add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`.
3. Configure a Webhook pointing to `https://yourdomain.com/api/payments/webhook` for the `payment.captured` event and set `RAZORPAY_WEBHOOK_SECRET`.

---

## 6. Running & Testing Locally

```bash
npm run typecheck
npm run lint
npm run test
npm run build
npm run dev
```

---

## 7. Vercel Deployment

1. Push this repository to GitHub/GitLab.
2. Import the project in [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example` in **Project Settings -> Environment Variables**.
4. Deploy. Update `NEXT_PUBLIC_APP_URL` and `GOOGLE_REDIRECT_URI` to your production Vercel domain.
