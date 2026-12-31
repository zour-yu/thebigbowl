# The Big Bowl — Brighton

**Live Demo:** https://thebigbowl.vercel.app/

Website for **The Big Bowl**, a family-run Vietnamese restaurant at **54 Preston St, Brighton BN1 2HE, England**, built with **Next.js (App Router, TypeScript)**, **Tailwind CSS v4**, and **MongoDB** (via Mongoose).

## Notes on Scope

Only verified details from the supplied brief, photos, and printed Friday Lunch Menu were used. Opening hours and full A La Carte prices were intentionally omitted rather than invented; visitors are directed to the restaurant's Google Business Profile and in-store menu.

## Features

- **Brand-matched visual design:** Built directly from The Big Bowl's real storefront and menu palette — deep navy (`#16293d`), warm plaster peach (`#f4d8c2`), and fresh herb green (`#2e8555`) — paired with Fraunces & Plus Jakarta Sans typography.
- **Interactive Friday Lunch Menu:** Filter by category (`Starters`, `Pho`, `Rice Dishes`, `House Specials`), toggle vegetarian/vegan-friendly options (`V`), view dipping sauce choices, inspect the original printed menu sheet in a lightbox modal, and browse verified A La Carte categories.
- **Story & Visit Sections:** Highlights Chris and Brandon Vu's family recipes, interior & storefront photography, Food Hygiene Rating 5, Google rating (`4.6 / 5` from ~484 reviews), embedded Google Map, and Instagram (`@thebigbowlbrighton`).
- **Working Contact Form + MongoDB Backend (`POST /api/contact`):**
  - Shared client/server validation using **Zod**
  - Contextual `Party Size` and `Preferred Date` fields for Group Bookings & Catering
  - Spam honeypot field
  - Unique booking/enquiry reference code (`TBB-XXXXXX`) returned on save
- **Protected Staff Enquiries Inbox (`/admin`):**
  - Passcode login backed by HMAC-SHA256 signed HttpOnly session cookies (`timingSafeEqual`)
  - Search, status/type filtering, status updates (`new`, `read`, `replied`), and delete support
- **SEO & Accessibility:** Metadata/OpenGraph tags, `Restaurant` JSON-LD structured data, semantic HTML landmarks, focus styling, and responsive mobile navigation.

## Architecture Note: Why Next.js Route Handlers instead of Express?

This app uses **Next.js App Router Route Handlers (`runtime = "nodejs"`)** instead of a separate Express server so that:
- Everything deploys cleanly to **Vercel** as a single repository with zero CORS configuration.
- MongoDB connections are cached across serverless invocations (`src/lib/mongodb.ts`).
- Zod validation schemas and TypeScript types are shared end-to-end between the form and API.

## Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local`) and fill in:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/the-big-bowl?retryWrites=true&w=majority
ADMIN_PASSCODE=choose-a-strong-passcode
ADMIN_SESSION_SECRET=optional-random-long-secret
```

## API Endpoints

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/contact` | Public | Validate and store a customer enquiry in MongoDB |
| `GET` | `/api/contact` | Admin | List, filter, and search stored enquiries |
| `PATCH` | `/api/contact/[id]` | Admin | Update enquiry status (`new`, `read`, `replied`) |
| `DELETE` | `/api/contact/[id]` | Admin | Remove an enquiry |
| `GET` / `POST` | `/api/admin/login` | Public | Check auth status / sign in with `ADMIN_PASSCODE` |
| `POST` | `/api/admin/logout` | Public | Clear admin session cookie |
| `GET` | `/api/health` | Public | Check MongoDB connectivity & config state |

## Local Development

```bash
npm install
cp .env.example .env.local
# Add MONGODB_URI and ADMIN_PASSCODE to .env.local
npm run dev
```

Visit `http://localhost:3000` for the restaurant site and `http://localhost:3000/admin` for the protected enquiries dashboard.

## Deploying to Vercel

1. Push this repository to GitHub (`.env.local` is gitignored).
2. Import the repository into Vercel.
3. Add `MONGODB_URI`, `ADMIN_PASSCODE`, and `ADMIN_SESSION_SECRET` under **Settings → Environment Variables**.
4. In MongoDB Atlas **Network Access**, ensure Vercel outbound connections are allowed (e.g., `0.0.0.0/0` with strong DB user credentials).
5. Deploy!
