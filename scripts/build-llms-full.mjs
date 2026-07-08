#!/usr/bin/env node
/**
 * Build llms-full.txt by fetching every whitelisted public route
 * from a running Next.js server, stripping HTML, and concatenating
 * with frontmatter separators per page.
 *
 * Usage:
 *   npm run dev   # in another terminal
 *   node scripts/build-llms-full.mjs http://localhost:3001
 *
 * Output: public/llms-full.txt
 */

import { promises as fs } from "node:fs";
import path from "node:path";

const BASE = process.argv[2] || "http://localhost:3001";
const OUT = path.resolve("public/llms-full.txt");

const ROUTES = [
  "/",
  "/house-cleaning",
  "/upholstery-cleaning",
  "/about",
  "/contact",
  "/reviews",
  "/blog",
  "/services/standard-cleaning",
  "/services/deep-cleaning",
  "/services/move-in-out",
  "/services/post-construction",
  "/services/airbnb-turnover",
  "/services/office-cleaning",
  "/services/sofa-cleaning",
  "/services/carpet-cleaning",
  "/services/mattress-cleaning",
  "/services/rug-cleaning",
  "/services/leather-cleaning",
  "/services/auto-upholstery",
  "/locations/bellevue",
  "/locations/seattle",
  "/locations/redmond",
  "/locations/kirkland",
  "/locations/issaquah",
  "/locations/sammamish",
  "/locations/bothell",
  "/locations/mercer-island",
  "/blog/holiday-cleaning-checklist-bellevue",
  "/blog/move-in-cleaning-cost-seattle-eastside-2025",
  "/blog/5-common-upholstery-stains-removal",
  "/blog/best-house-cleaners-bellevue-how-to-choose",
  "/blog/steam-vs-dry-cleaning-upholstery",
  "/blog/hourly-vs-flat-rate-cleaning",
  "/blog/deep-cleaning-cost-bellevue-2026",
  "/blog/move-out-cleaning-checklist-bellevue-renters",
  "/blog/sofa-cleaning-cost-bellevue",
  "/blog/weekly-vs-biweekly-house-cleaning",
];

function htmlToText(html) {
  // Drop scripts/styles/JSON-LD (noise for AI)
  html = html.replace(/<script[\s\S]*?<\/script>/gi, " ");
  html = html.replace(/<style[\s\S]*?<\/style>/gi, " ");
  html = html.replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  html = html.replace(/<svg[\s\S]*?<\/svg>/gi, " ");
  // Collapse <header> / <footer> nav to avoid huge repeat blocks
  // (left as-is for now; per-page Markdown variants handle this better)
  // Remove navigation aria-label sections to prevent menu noise
  // Keep <h1-h6> markers as markdown headers
  html = html.replace(/<h1[^>]*>/gi, "\n\n# ");
  html = html.replace(/<h2[^>]*>/gi, "\n\n## ");
  html = html.replace(/<h3[^>]*>/gi, "\n\n### ");
  html = html.replace(/<h4[^>]*>/gi, "\n\n#### ");
  html = html.replace(/<\/h[1-6]>/gi, "\n");
  // Lists → markdown bullets
  html = html.replace(/<li[^>]*>/gi, "\n- ");
  html = html.replace(/<\/li>/gi, "");
  html = html.replace(/<\/?(ul|ol)[^>]*>/gi, "\n");
  // Paragraph breaks
  html = html.replace(/<\/?p[^>]*>/gi, "\n\n");
  html = html.replace(/<br\s*\/?>/gi, "\n");
  // Drop remaining tags
  html = html.replace(/<[^>]+>/g, " ");
  // Decode common entities
  html = html
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&times;/g, "x")
    .replace(/&#x27;/g, "'")
    .replace(/&hellip;/g, "...");
  // Collapse whitespace
  html = html.replace(/[ \t]+/g, " ");
  html = html.replace(/\n{3,}/g, "\n\n");
  return html.trim();
}

function extractMain(html) {
  // Prefer <main>...</main> if present (skips nav/footer noise)
  const m = html.match(/<main[\s\S]*?<\/main>/i);
  if (m) return m[0];
  return html;
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? m[1].trim().replace(/&amp;/g, "&") : "";
}

async function buildOne(route) {
  const url = BASE.replace(/\/$/, "") + route;
  const resp = await fetch(url, { headers: { "user-agent": "acme-cleaning-llms-builder/1.0" } });
  if (!resp.ok) throw new Error(`${route} -> HTTP ${resp.status}`);
  const html = await resp.text();
  const title = extractTitle(html);
  const main = extractMain(html);
  const text = htmlToText(main);
  return { route, url, title, text };
}

async function main() {
  const blocks = [];
  let ok = 0,
    fail = 0;
  for (const route of ROUTES) {
    try {
      const { url, title, text } = await buildOne(route);
      blocks.push(
        `---\nurl: ${url}\ntitle: ${title}\npath: ${route}\n---\n\n${text}\n`,
      );
      ok++;
      process.stdout.write(`  OK | ${route}\n`);
    } catch (e) {
      fail++;
      process.stdout.write(`  ERR | ${route}: ${e.message}\n`);
    }
  }

  const header = `# Acme Cleaning Co Cleaning Services — Full Public Content Corpus\n\n> Concatenated content of every public page. Generated for AI agents to consume in a single fetch.\n> Source of truth: https://example.com/\n> Generated: ${new Date().toISOString().slice(0, 10)}\n> Pages: ${ok}/${ROUTES.length}\n\n`;

  await fs.writeFile(OUT, header + blocks.join("\n\n"), "utf-8");
  console.log(`\nWrote ${OUT} (${ok} pages, ${fail} failed)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
