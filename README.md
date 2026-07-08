# local-service-site — Next.js template for local service businesses

A production-grade Next.js 16 template for a local service business (cleaning, detailing, HVAC, landscaping, etc.) built for **local SEO + AI-visibility (GEO/AEO)** and organic lead generation. Fill in one content file, drop in your branding, and ship.

![Next.js](https://img.shields.io/badge/Next.js_16-000?logo=next.js) ![React](https://img.shields.io/badge/React_19-20232a?logo=react) ![Tailwind](https://img.shields.io/badge/Tailwind_4-06B6D4?logo=tailwindcss&logoColor=fff) ![License](https://img.shields.io/badge/license-MIT-green)

> This is a genericized, brand-free template extracted from a real client build. All names, contacts, and content are placeholders (`Acme Cleaning Co`, `example.com`, `(555) 123-4567`). Photos are intentionally not included (see below).

## What you get

- **Local SEO baked in** — JSON-LD for LocalBusiness, Service, FAQPage, Review, AggregateRating, BreadcrumbList, Organization, WebSite (`src/lib/schema.ts`), dynamic `sitemap.xml` and `robots.txt`, per-page metadata helper.
- **AI-visibility (GEO/AEO)** — a `/llms.txt` business profile plus `.well-known/` agent-readiness files (agent-skills index, MCP server card, API catalog) so ChatGPT/Claude/Perplexity/Gemini can cite the site.
- **Programmatic pages** — `/services/[slug]` and `/locations/[city]` generate from data, so one edit spins up many pages.
- **MDX blog** — posts in `content/blog/` with a `_template.mdx` starter; schema auto-injects.
- **Lead capture** — `QuoteForm` → `/api/booking`, Zod-validated, delivered via Resend email + Telegram, with optional Cloudflare Turnstile.
- **Single source of truth** — edit `src/content/business.ts`, `services.ts`, `locations.ts`, `faqs.ts` and the whole site updates.

## Tech stack

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Radix UI / shadcn-pattern components · react-hook-form + Zod · Resend · Telegram Bot API · MDX · Vercel.

## Customize it

1. Edit `src/content/business.ts` — name, NAP, hours, geo, socials.
2. Edit `services.ts`, `locations.ts`, `faqs.ts` — your offerings, service-area cities, FAQs.
3. Replace logo/tokens in `src/app/globals.css` (design tokens live there).
4. Add posts to `content/blog/` from `_template.mdx`.
5. Copy `.env.example` to `.env.local` and fill keys.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill Resend + Telegram (+ Turnstile) keys
npm run dev
npm run build && npm start
```

## Environment

See `.env.example`. Keys: `RESEND_API_KEY`, `RESEND_FROM`, `BOOKING_EMAIL_TO`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_IDS`, `TURNSTILE_SECRET_KEY` + `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_SITE_URL`.

## A note on images

Photos are **not** committed (this is a template, and the originals were client-owned). `*.jpg/png/webp/avif/gif` are gitignored. Add your own to `public/images/` and reference them from the content files. SVG logos/icons are kept as placeholders.

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md).

## License

MIT — see [LICENSE](LICENSE).
