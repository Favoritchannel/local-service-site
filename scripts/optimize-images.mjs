#!/usr/bin/env node
/**
 * Image optimization pipeline for Acme Cleaning Co.
 *
 * For every .jpg/.png in /public/images/, generates:
 *   - resized.jpg (max 1920px wide, quality 82)
 *   - .webp sibling (quality 80)
 *   - .avif sibling (quality 60)
 *
 * Next.js will still serve via /_next/image (further runtime optimization),
 * but this pre-bake makes:
 *   - Build faster (smaller source for next/image to process)
 *   - First request not block on transcoding huge originals
 *   - Direct <img> fallbacks already light
 *
 * Run: npm run optimize:images
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = path.resolve("public/images");
const MAX_WIDTH = 1920;
const HERO_MAX = 2880; // hero images get a larger source for retina/4K

// Per-folder size targets (max width in px)
const FOLDER_WIDTH = {
  hero: HERO_MAX,
  services: 1800,
  gallery: 1800,
  locations: 1800,
  blog: 1800,
  team: 1800,
  logo: 0, // don't resize logos
};

// Per-folder JPEG/WebP/AVIF quality. Hero is sharper because it's
// the user's first impression and may be displayed at full bleed.
const FOLDER_QUALITY = {
  hero: { jpeg: 90, webp: 88, avif: 75 },
};
function pickQuality(file) {
  const segments = file.split(path.sep);
  for (const s of segments) if (FOLDER_QUALITY[s]) return FOLDER_QUALITY[s];
  return { jpeg: 82, webp: 80, avif: 60 };
}

// Files to skip entirely
const SKIP = new Set(["placeholder.svg"]);

const stats = { processed: 0, savedBytes: 0, errors: 0 };

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
    } else if (/\.(jpe?g|png)$/i.test(entry.name) && !SKIP.has(entry.name)) {
      await optimize(full);
    }
  }
}

function pickMaxWidth(filePath) {
  const segments = filePath.split(path.sep);
  for (const s of segments) {
    if (FOLDER_WIDTH[s] !== undefined) return FOLDER_WIDTH[s];
  }
  return MAX_WIDTH;
}

async function optimize(file) {
  try {
    const maxW = pickMaxWidth(file);
    if (maxW === 0) {
      // Logo — skip resize but still produce avif/webp
    }

    const orig = await fs.stat(file);
    const buf = await fs.readFile(file);
    const img = sharp(buf, { failOn: "none" });
    const meta = await img.metadata();

    let pipeline = sharp(buf, { failOn: "none" });
    if (maxW > 0 && meta.width && meta.width > maxW) {
      pipeline = pipeline.resize({ width: maxW, withoutEnlargement: true });
    }

    const base = file.replace(/\.(jpe?g|png)$/i, "");
    const ext = path.extname(file).toLowerCase();

    const q = pickQuality(file);

    // Rewrite original (compressed)
    if (ext === ".png") {
      await pipeline.clone().png({ quality: 92, compressionLevel: 9 }).toFile(file + ".tmp");
    } else {
      await pipeline.clone().jpeg({ quality: q.jpeg, mozjpeg: true }).toFile(file + ".tmp");
    }
    await fs.rename(file + ".tmp", file);

    // WebP
    await pipeline.clone().webp({ quality: q.webp }).toFile(`${base}.webp`);

    // AVIF
    await pipeline.clone().avif({ quality: q.avif, effort: 4 }).toFile(`${base}.avif`);

    const newStat = await fs.stat(file);
    const saved = orig.size - newStat.size;
    stats.savedBytes += saved;
    stats.processed += 1;

    const pct = ((saved / orig.size) * 100).toFixed(0);
    const rel = path.relative(PUBLIC_DIR, file);
    console.log(
      `✓ ${rel.padEnd(48)} ${(orig.size / 1024).toFixed(0).padStart(5)}KB → ${(newStat.size / 1024).toFixed(0).padStart(5)}KB  (-${pct}%)`,
    );
  } catch (err) {
    stats.errors += 1;
    console.error(`✗ ${file}: ${err.message}`);
  }
}

console.log(`Optimizing images in ${PUBLIC_DIR}…\n`);
await walk(PUBLIC_DIR);
console.log(
  `\nDone — ${stats.processed} files, ${(stats.savedBytes / 1024 / 1024).toFixed(2)} MB saved${stats.errors ? `, ${stats.errors} errors` : ""}.`,
);
