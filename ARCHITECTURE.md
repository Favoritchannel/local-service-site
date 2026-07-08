# Architecture

A content-driven Next.js App Router site. You edit data files; pages, schema, sitemap, and AI-readiness files generate from them.

```
src/content/*.ts  (business, services, locations, faqs, reviews)
        │  single source of truth
        ▼
src/app/  ──►  pages (App Router)
  page.tsx                 home / service selector
  house-cleaning, upholstery-cleaning   category homes
  services/[slug]          programmatic service pages
  locations/[city]         programmatic local-SEO pages
  blog/, blog/[slug]       MDX blog (content/blog/*.mdx)
  contact                  QuoteForm
  api/booking/route.ts     lead delivery
  sitemap.ts, robots.ts    auto-generated

src/lib/
  schema.ts   JSON-LD generators (LocalBusiness, Service, FAQPage, Review, ...)
  seo.ts      per-page metadata helper
  blog.ts     MDX loader
  telegram.ts lead delivery

public/
  llms.txt                 AI-citable business profile
  .well-known/             agent-readiness (agent-skills index, MCP card, API catalog)
```

## Data flow

1. Content lives in `src/content/*.ts` (typed).
2. Pages and `src/lib/schema.ts` read that content to render HTML + inject JSON-LD.
3. `sitemap.ts` enumerates static + programmatic routes.
4. A visitor submits `QuoteForm` → `POST /api/booking` → Zod validation → Resend email + Telegram message in parallel.

## Why it is structured this way

One content edit updates every page, its schema, and the sitemap at once. That keeps NAP consistent (a local-SEO requirement) and makes the site cheap to re-skin for a new business.
