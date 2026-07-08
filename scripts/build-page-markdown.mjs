#!/usr/bin/env node
/**
 * Build per-page Markdown variants in public/_md/ for content negotiation.
 *
 * For each whitelisted route, fetch HTML from running Next.js server,
 * extract <main>, convert to Markdown, save as /public/_md/{path}.md.
 *
 * Middleware at /middleware.ts handles `Accept: text/markdown` by
 * rewriting requests to these files.
 *
 * Usage:
 *   npm run dev   # in another terminal
 *   node scripts/build-page-markdown.mjs http://localhost:3001
 */

import { promises as fs } from "node:fs";
import path from "node:path";

const BASE = process.argv[2] || "http://localhost:3001";
const OUT_DIR = path.resolve("public/_md");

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

function htmlToMarkdown(html) {
  html = html.replace(/<script[\s\S]*?<\/script>/gi, " ");
  html = html.replace(/<style[\s\S]*?<\/style>/gi, " ");
  html = html.replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  html = html.replace(/<svg[\s\S]*?<\/svg>/gi, " ");
  html = html.replace(/<header[^>]*data-section[^>]*>/gi, "<header>");
  html = html.replace(/<h1[^>]*>/gi, "\n\n# ");
  html = html.replace(/<h2[^>]*>/gi, "\n\n## ");
  html = html.replace(/<h3[^>]*>/gi, "\n\n### ");
  html = html.replace(/<h4[^>]*>/gi, "\n\n#### ");
  html = html.replace(/<\/h[1-6]>/gi, "\n");
  html = html.replace(/<li[^>]*>/gi, "\n- ");
  html = html.replace(/<\/li>/gi, "");
  html = html.replace(/<\/?(ul|ol)[^>]*>/gi, "\n");
  html = html.replace(/<\/?p[^>]*>/gi, "\n\n");
  html = html.replace(/<br\s*\/?>/gi, "\n");
  html = html.replace(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)");
  html = html.replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, "**$1**");
  html = html.replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, "**$1**");
  html = html.replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, "*$1*");
  html = html.replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, "*$1*");
  html = html.replace(/<[^>]+>/g, " ");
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
  html = html.replace(/[ \t]+/g, " ");
  html = html.replace(/\n{3,}/g, "\n\n");
  return html.trim();
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? m[1].trim().replace(/&amp;/g, "&") : "";
}

function extractMain(html) {
  const m = html.match(/<main[\s\S]*?<\/main>/i);
  if (m) return m[0];
  return html;
}

function extractMetaDescription(html) {
  const m = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  return m ? m[1] : "";
}

function pathToFile(route) {
  if (route === "/") return "index.md";
  return route.replace(/^\//, "") + ".md";
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  let ok = 0,
    fail = 0;
  for (const route of ROUTES) {
    const url = BASE.replace(/\/$/, "") + route;
    try {
      const resp = await fetch(url, { headers: { "user-agent": "acme-cleaning-md-builder/1.0" } });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const html = await resp.text();
      const title = extractTitle(html);
      const desc = extractMetaDescription(html);
      const main = extractMain(html);
      const body = htmlToMarkdown(main);

      const frontmatter = `---\ntitle: ${title}\ndescription: ${desc}\nurl: ${url}\npath: ${route}\nupdated: ${new Date().toISOString().slice(0, 10)}\n---\n\n`;
      const outRel = pathToFile(route);
      const outAbs = path.join(OUT_DIR, outRel);
      await fs.mkdir(path.dirname(outAbs), { recursive: true });
      await fs.writeFile(outAbs, frontmatter + body + "\n", "utf-8");
      ok++;
      process.stdout.write(`  OK | ${route} -> _md/${outRel}\n`);
    } catch (e) {
      fail++;
      process.stdout.write(`  ERR | ${route}: ${e.message}\n`);
    }
  }
  console.log(`\nWrote ${ok}/${ROUTES.length} markdown variants to public/_md/ (${fail} failed)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
