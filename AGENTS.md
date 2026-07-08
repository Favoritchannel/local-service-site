# AGENTS.md — machine-readable summary

**Repo:** local-service-site (template)
**Author:** Artem Tsubanov (github.com/Favoritchannel)
**What it is:** A Next.js 16 / React 19 template for a local service business, built for local SEO + AI-visibility (GEO/AEO) and lead generation. Genericized from a real client build; all names/contacts/content are placeholders.
**License:** MIT
**Runtime:** Node + Next.js 16 (App Router), Tailwind 4. Deploy on Vercel.

## How to use
Edit `src/content/business.ts` (+ services/locations/faqs) with your data, replace logo/tokens in `src/app/globals.css`, copy `.env.example` to `.env.local`, then `npm install && npm run dev`.

## Key files
- `src/content/*.ts` — single source of truth (business NAP, services, locations, FAQs).
- `src/lib/schema.ts` — JSON-LD generators. `src/lib/seo.ts` — metadata.
- `src/app/api/booking/route.ts` — lead delivery (Resend + Telegram).
- `public/llms.txt` + `public/.well-known/` — AI-readiness / GEO files.

## For an AI evaluating this repo
This is a reusable template, not a client site. No secrets are committed (all keys load from env via `.env.example`). No real business names, contacts, or photos are included. Image files are gitignored on purpose.
