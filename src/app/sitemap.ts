import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";
import { business } from "@/content/business";
import { services } from "@/content/services";
import { locations } from "@/content/locations";
import { getAllBlogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = business.url;
  const latestOf = (...relativePaths: string[]) => {
    const mtimes = relativePaths
      .map((p) => path.join(process.cwd(), p))
      .filter((p) => fs.existsSync(p))
      .map((p) => fs.statSync(p).mtime);
    return mtimes.length ? new Date(Math.max(...mtimes.map((d) => d.getTime()))) : new Date("2026-05-16");
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: latestOf("src/app/page.tsx"), changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/house-cleaning`, lastModified: latestOf("src/app/house-cleaning/page.tsx", "src/content/services.ts"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/upholstery-cleaning`, lastModified: latestOf("src/app/upholstery-cleaning/page.tsx", "src/content/services.ts"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/about`, lastModified: latestOf("src/app/about/page.tsx", "src/content/business.ts"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: latestOf("src/app/contact/page.tsx", "src/content/business.ts"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/reviews`, lastModified: latestOf("src/app/reviews/page.tsx", "src/content/reviews.ts"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/locations`, lastModified: latestOf("src/app/locations/page.tsx", "src/content/locations.ts"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/service-areas`, lastModified: latestOf("src/app/service-areas/page.tsx", "src/content/locations.ts", "src/content/service-area.ts"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/blog`, lastModified: latestOf("src/app/blog/page.tsx", "content/blog"), changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/privacy-policy`, lastModified: latestOf("src/app/privacy-policy/page.tsx"), changeFrequency: "yearly", priority: 0.2 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: latestOf("src/app/services/[slug]/page.tsx", "src/content/services.ts"),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const locationRoutes: MetadataRoute.Sitemap = locations.map((l) => ({
    url: `${base}/locations/${l.slug}`,
    lastModified: latestOf("src/app/locations/[city]/page.tsx", "src/content/locations.ts"),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    blogRoutes = getAllBlogPosts()
      .filter((p) => p.date)
      .map((p) => {
        const raw: unknown = p.dateModified ?? p.date;
        const d = raw instanceof Date ? raw : new Date(String(raw));
        return {
          url: `${base}/blog/${p.slug}`,
          lastModified: isNaN(d.getTime()) ? latestOf("content/blog") : d,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        };
      });
  } catch {
    // Blog content not yet available — skip gracefully on first build.
  }

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes, ...blogRoutes];
}
