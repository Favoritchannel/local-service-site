import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Star, ExternalLink } from "lucide-react";
import { reviews, aggregateRating } from "@/content/reviews";
import { buildMetadata } from "@/lib/seo";
import {
  localBusinessSchema,
  organizationSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import { business } from "@/content/business";
import { reviewHref, platformLabel } from "@/lib/review-link";

export const metadata = buildMetadata({
  title: "Reviews — 5.0★ across Verified Cleanings",
  description:
    "Read verified 5-star reviews. House cleaning, deep cleaning, upholstery, and post-construction across Your City and the surrounding area.",
  path: "/reviews",
});

export default function ReviewsPage() {
  const agg = aggregateRating();
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Reviews", url: `${business.url}/reviews` },
          ]),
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
              Reviews
            </span>
            <h1 className="text-display text-[40px] md:text-[60px] lg:text-[72px] leading-[1.04]">
              5.0★ across{" "}
              <span style={{ fontFamily: "var(--font-libre-caslon)" }} className="italic text-brand">
                {agg.reviewCount}+
              </span>{" "}
              verified cleanings.
            </h1>
            <div
              className="mt-8 flex items-center justify-center gap-2"
              style={{ color: "var(--brand)" }}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={22} fill="currentColor" aria-hidden />
              ))}
            </div>
            <p className="mt-7 text-[17px] md:text-[18px] text-ink-soft leading-[1.6]">
              Every review below is sourced from Google or Thumbtack with the reviewer&apos;s name
              preserved for attribution. Read more on{" "}
              <a
                href={business.social.google}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-brand-deep hover:text-brand"
              >
                Google
              </a>{" "}
              or{" "}
              <a
                href={business.social.thumbtack}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-brand-deep hover:text-brand"
              >
                Thumbtack
              </a>
              .
            </p>
          </div>
        </section>

        <section data-section className="bg-surface-container-lowest">
          <div className="shell">
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {reviews.map((r) => (
                <li key={r.id}>
                  <a
                    href={reviewHref(r)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${r.author}'s review on ${platformLabel(r.platform)}`}
                    className="relative bg-surface-container-low rounded-xl p-8 flex flex-col border border-[rgba(74,49,77,0.05)] overflow-hidden hover:border-[rgba(146,109,140,0.4)] transition-colors h-full"
                    style={{ boxShadow: "var(--shadow-soft)" }}
                  >
                    <span
                      aria-hidden
                      style={{
                        fontFamily: "var(--font-libre-caslon)",
                        color: "var(--brand-fixed)",
                        lineHeight: 1,
                      }}
                      className="absolute -top-3 left-4 text-[96px] select-none pointer-events-none"
                    >
                      &ldquo;
                    </span>
                    <div className="relative flex items-center justify-between mb-5">
                      <div
                        className="flex gap-0.5"
                        aria-label={`${r.rating} of 5 stars`}
                        style={{ color: "var(--brand)" }}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={i < r.rating ? "currentColor" : "none"}
                            strokeWidth={1.5}
                            aria-hidden
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand inline-flex items-center gap-1">
                        {platformLabel(r.platform)}
                        <ExternalLink size={10} strokeWidth={1.8} aria-hidden />
                      </span>
                    </div>
                    <blockquote className="relative text-[15.5px] leading-[1.6] flex-1 text-ink z-10">
                      {r.quote}
                    </blockquote>
                    <footer className="relative mt-6 pt-5 border-t border-[rgba(74,49,77,0.08)] text-[13px]">
                      <div
                        style={{ fontFamily: "var(--font-libre-caslon)" }}
                        className="text-[18px] text-ink"
                      >
                        {r.author}
                      </div>
                      <div className="text-muted text-[11px] mt-1 tnum uppercase tracking-[0.14em]">
                        {new Date(r.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </footer>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
