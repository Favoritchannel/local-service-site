"use client";

import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { reviews, type Review } from "@/content/reviews";
import { business } from "@/content/business";
import { reviewHref, platformLabel } from "@/lib/review-link";

const GBP_HREF = business.social.googleBusinessProfile;

interface ReviewsCarouselProps {
  filterService?: "house" | "upholstery";
  eyebrow?: string;
  title?: string;
}

export function ReviewsCarousel({
  filterService,
  eyebrow = "Reviews",
  title = "What our clients say.",
}: ReviewsCarouselProps) {
  const filtered = filterService
    ? reviews.filter((r) => r.service === filterService || r.service === "both")
    : reviews;

  const list = filtered.length ? filtered : reviews;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 5500, stopOnInteraction: true })],
  );
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section
      id="reviews"
      data-section
      aria-labelledby="reviews-title"
      className="bg-surface-container-low"
    >
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-16">
          <div className="lg:col-span-6">
            <SectionLabel index="06" label={eyebrow} />
            <h2
              id="reviews-title"
              className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
            >
              {title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 self-end flex items-center gap-4 text-[14px] text-ink-soft">
            <div
              className="flex gap-0.5"
              aria-label="Average rating 5 of 5 stars"
              style={{ color: "var(--brand)" }}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" aria-hidden />
              ))}
            </div>
            <span className="font-semibold tnum text-brand-deep text-[16px]">5.0</span>
            <span className="text-muted text-[13px] uppercase tracking-[0.12em]">
              · trusted local reviews
            </span>
            <a
              href={GBP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand hover:text-brand-deep transition"
            >
              See on Google
              <ExternalLink size={11} strokeWidth={1.8} aria-hidden />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden -mx-3 md:-mx-4" ref={emblaRef}>
            <div className="flex">
              {list.map((r) => (
                <div
                  key={r.id}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 px-3 md:px-4"
                >
                  <a
                    href={reviewHref(r)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${r.author}'s review on ${platformLabel(r.platform)}`}
                    className="block h-full"
                  >
                  <article
                    className="relative h-full bg-surface-container-lowest rounded-xl p-8 md:p-9 flex flex-col overflow-hidden border border-[rgba(74,49,77,0.05)] hover:border-[rgba(146,109,140,0.4)] transition-colors cursor-pointer"
                    style={{ boxShadow: "var(--shadow-soft)" }}
                  >
                    {/* Decorative pull-quote glyph */}
                    <span
                      aria-hidden
                      style={{
                        fontFamily: "var(--font-libre-caslon)",
                        color: "var(--brand-fixed)",
                        lineHeight: 1,
                      }}
                      className="absolute -top-4 left-5 text-[120px] select-none pointer-events-none"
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
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                        {platformLabel(r.platform)}
                      </span>
                    </div>

                    <blockquote className="relative text-[15.5px] md:text-[16.5px] leading-[1.6] flex-1 text-ink line-clamp-[10] z-10">
                      {r.quote}
                    </blockquote>

                    <footer className="relative mt-7 pt-5 border-t border-[rgba(74,49,77,0.08)] text-[13px] flex items-end justify-between">
                      <div>
                        <div
                          className="text-display text-[18px] text-ink"
                        >
                          {r.author}
                        </div>
                        <div className="text-muted text-[11px] mt-1 tnum uppercase tracking-[0.14em]">
                          {new Date(r.date).toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                          })}
                        </div>
                      </div>
                      <ExternalLink
                        size={14}
                        strokeWidth={1.6}
                        className="text-muted/60 mb-0.5"
                        aria-hidden
                      />
                    </footer>
                  </article>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 flex items-center justify-between">
            <div className="flex gap-1.5">
              {list.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    selected === i
                      ? "w-10 bg-brand"
                      : "w-1.5 bg-brand-soft/30 hover:bg-brand-soft"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous review"
                className="w-11 h-11 rounded-full border border-[rgba(74,49,77,0.12)] bg-surface-container-lowest text-ink-soft hover:bg-brand hover:text-white hover:border-brand transition flex items-center justify-center"
              >
                <ChevronLeft size={18} strokeWidth={1.8} aria-hidden />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next review"
                className="w-11 h-11 rounded-full border border-[rgba(74,49,77,0.12)] bg-surface-container-lowest text-ink-soft hover:bg-brand hover:text-white hover:border-brand transition flex items-center justify-center"
              >
                <ChevronRight size={18} strokeWidth={1.8} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
