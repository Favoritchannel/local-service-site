import Link from "next/link";
import Image from "next/image";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight } from "lucide-react";
import { getAllBlogPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { organizationSchema, websiteSchema, breadcrumbSchema } from "@/lib/schema";
import { business } from "@/content/business";

export const metadata = buildMetadata({
  title: "Blog — House & Upholstery Cleaning Guides",
  description:
    "Cleaning guides, pricing breakdowns, and local advice from Acme Local Services — your city's premium house and upholstery cleaning team. New posts twice monthly.",
  path: "/blog",
});

const CATEGORY_LABEL = {
  "house-cleaning": "House Cleaning",
  upholstery: "Upholstery",
  "local-guides": "Local Guides",
} as const;

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Blog", url: `${business.url}/blog` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": `${business.url}/blog#blog`,
            url: `${business.url}/blog`,
            name: `${business.brand} Blog`,
            publisher: { "@id": `${business.url}#organization` },
          },
        ]}
      />
      <Masthead />
      <main className="flex-1">
        <section className="relative -mt-[80px] pt-32 md:pt-36 pb-16 md:pb-20 bg-surface-container-low">
          <div className="shell text-center max-w-3xl mx-auto">
            <span
              className="glass inline-block px-4 py-1.5 text-eyebrow mb-7"
              style={{ borderRadius: "999px", fontSize: "10px" }}
            >
              Blog
            </span>
            <h1 className="text-display text-[40px] md:text-[60px] lg:text-[72px] leading-[1.04]">
              Cleaning,{" "}
              <span style={{ fontFamily: "var(--font-libre-caslon)" }} className="italic text-brand">
                explained
              </span>
              .
            </h1>
            <p className="mt-7 text-[17px] md:text-[18px] text-ink-soft leading-[1.65]">
              Honest guides on cleaning, pricing, and local living. Written by the
              Acme Local Services team based on actual jobs we&apos;ve done.
            </p>
          </div>
        </section>

        <section data-section className="bg-surface-container-lowest">
          <div className="shell">
            {posts.length === 0 ? (
              <p className="text-center text-muted">New posts coming soon.</p>
            ) : (
              <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
                {posts.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group relative block bg-surface-container-low rounded-xl overflow-hidden transition-shadow duration-500 hover:shadow-[var(--shadow-elevated)] h-full flex flex-col"
                    >
                      <div className="relative aspect-[16/10] bg-surface-container overflow-hidden">
                        {p.image && (
                          <Image
                            src={p.image}
                            alt={p.title}
                            fill
                            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>
                      <div className="p-6 md:p-7 flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-3 text-[11px] uppercase tracking-[0.14em] text-brand-deep font-semibold">
                          <span>{CATEGORY_LABEL[p.category]}</span>
                          <span className="text-muted-light">·</span>
                          <time dateTime={p.date} className="tnum text-muted">
                            {new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </time>
                        </div>
                        <h2 className="text-[18px] md:text-[20px] font-semibold tracking-tight leading-snug">
                          {p.title}
                        </h2>
                        <p className="mt-3 text-[14px] text-muted leading-relaxed flex-1 line-clamp-3">
                          {p.description}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand group-hover:translate-x-0.5 transition-transform">
                          Read →
                          <ArrowRight size={13} strokeWidth={1.8} aria-hidden />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
