import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Star } from "lucide-react";
import { business } from "@/content/business";

interface HeroProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta?: string;
  image: string;
  imageAlt: string;
  trustBadges: string[];
  /** When true, render Stitch-style full-bleed editorial hero (background image, centered text). */
  variant?: "split" | "editorial";
}

export function Hero({
  eyebrow,
  title,
  italicWord,
  subtitle,
  primaryCta,
  primaryHref,
  secondaryCta,
  image,
  imageAlt,
  trustBadges,
  variant = "editorial",
}: HeroProps) {
  const renderTitle = () => {
    if (!italicWord) return title;
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <span
          style={{ fontFamily: "var(--font-libre-caslon)" }}
          className="italic text-brand"
        >
          {italicWord}
        </span>
        {parts[1] ?? ""}
      </>
    );
  };

  if (variant === "split") {
    // Legacy split layout — preserved for routes that need image-right asymmetry.
    return (
      <section
        id="top"
        className="relative pt-10 pb-16 md:pt-14 md:pb-24 lg:pt-16 lg:pb-32 overflow-hidden bg-surface"
        aria-labelledby="hero-title"
      >
        <div className="shell grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7" data-fade-in>
            <p className="text-eyebrow mb-6">{eyebrow}</p>
            <h1
              id="hero-title"
              className="text-display text-[40px] sm:text-[56px] md:text-[72px] lg:text-[84px]"
            >
              {renderTitle()}
            </h1>
            <p className="mt-7 max-w-xl text-[17px] md:text-[18px] text-ink-soft leading-relaxed">
              {subtitle}
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href={primaryHref} className="btn btn-primary group">
                {primaryCta}
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  className="ml-1 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              {secondaryCta && (
                <a href={`tel:${business.phoneE164}`} className="btn btn-outline">
                  <Phone size={15} strokeWidth={1.75} aria-hidden />
                  <span className="tnum">{secondaryCta}</span>
                </a>
              )}
            </div>
            <ul className="mt-11 flex flex-wrap gap-x-6 gap-y-3 text-[13px] text-ink-soft">
              <li className="inline-flex items-center gap-2 font-medium">
                <span className="flex gap-0.5" aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" className="text-star" aria-hidden />
                  ))}
                </span>
                <span className="tnum">top-rated</span>
              </li>
              {trustBadges.map((b) => (
                <li key={b} className="inline-flex items-center gap-2">
                  <span className="inline-block w-1 h-1 rounded-full bg-brand" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="lg:col-span-5 relative aspect-[4/5] lg:aspect-[3/4] w-full rounded-xl overflow-hidden"
            data-fade-in
            style={{ animationDelay: "150ms" }}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    );
  }

  // Editorial — Stitch Velvet & Vellum hero
  return (
    <section
      id="top"
      className="relative -mt-[80px] isolate min-h-[88vh] md:min-h-[92vh] flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-title"
      style={{ background: "var(--surface)" }}
    >
      {/* Background photo */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={92}
        />
        {/* Soft vellum veil — keeps photo visible but lifts text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,248,245,0.55) 0%, rgba(255,248,245,0.45) 30%, rgba(255,248,245,0.55) 65%, rgba(255,248,245,0.98) 100%)",
          }}
          aria-hidden
        />
      </div>

      <div className="relative shell text-center pt-24 md:pt-28 pb-20 md:pb-24">
        {/* Glass pill eyebrow */}
        <div className="inline-flex" data-fade-in>
          <span
            className="glass inline-block px-5 py-2 rounded-pill text-eyebrow"
            style={{ borderRadius: "999px" }}
          >
            {eyebrow}
          </span>
        </div>

        <h1
          id="hero-title"
          className="text-display mt-7 md:mt-9 mx-auto max-w-[18ch] text-[40px] sm:text-[56px] md:text-[72px] lg:text-[84px]"
          data-fade-in
          style={{ animationDelay: "80ms" }}
        >
          {renderTitle()}
        </h1>

        <p
          className="mt-6 md:mt-8 mx-auto max-w-2xl text-[17px] md:text-[19px] text-ink-soft leading-[1.55]"
          data-fade-in
          style={{ animationDelay: "160ms" }}
        >
          {subtitle}
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
          data-fade-in
          style={{ animationDelay: "240ms" }}
        >
          <Link href={primaryHref} className="btn btn-primary group">
            {primaryCta}
            <ArrowRight
              size={16}
              strokeWidth={1.75}
              className="ml-1 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
          {secondaryCta && (
            <a href={`tel:${business.phoneE164}`} className="btn btn-outline">
              <Phone size={15} strokeWidth={1.75} aria-hidden />
              <span className="tnum">{secondaryCta}</span>
            </a>
          )}
        </div>

        <ul
          className="mt-12 md:mt-14 flex flex-wrap gap-x-7 gap-y-3 text-[13px] text-ink-soft justify-center"
          data-fade-in
          style={{ animationDelay: "320ms" }}
        >
          <li className="inline-flex items-center gap-2 font-medium">
            <span className="flex gap-0.5" aria-label="5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" className="text-star" aria-hidden />
              ))}
            </span>
            <span className="tnum">top-rated</span>
          </li>
          {trustBadges.map((b) => (
            <li key={b} className="inline-flex items-center gap-2">
              <span
                className="inline-block w-1 h-1 rounded-full"
                style={{ background: "var(--brand)" }}
                aria-hidden
              />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
