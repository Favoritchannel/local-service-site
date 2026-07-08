import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Home, Sofa, Phone, Star } from "lucide-react";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { business } from "@/content/business";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Upholstery, Sofa & House Cleaning in your city",
  description:
    "Upholstery, sofa, mattress and rug cleaning specialists in Your City and the surrounding area. Full-home house cleaning too. consistently top-rated.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[localBusinessSchema(), organizationSchema(), websiteSchema()]} />
      <Masthead />

      {/* Editorial hero — lifestyle background, glass pill, centered title */}
      <section
        id="top"
        className="relative -mt-[80px] isolate min-h-[92vh] flex items-center overflow-hidden"
        aria-labelledby="hero-title"
        style={{ background: "var(--surface)" }}
      >
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/placeholder.svg"
            alt="Boutique-style modern kitchen — Acme Local Services curated cleaning service across Your City and the surrounding area"
            fill
            priority
            sizes="100vw"
            quality={92}
            className="object-cover object-center"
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

        <div className="shell relative w-full pt-32 pb-20 md:pt-36 md:pb-24 text-center">
          <div className="inline-flex" data-fade-in>
            <span
              className="glass inline-block px-5 py-2 text-eyebrow"
              style={{ borderRadius: "999px" }}
            >
              Upholstery specialists · Your City · Surrounding Area
            </span>
          </div>
          <h1
            id="hero-title"
            className="text-display mt-7 mx-auto max-w-[16ch] text-[42px] sm:text-[60px] md:text-[78px] lg:text-[92px]"
            data-fade-in
            style={{ animationDelay: "80ms" }}
          >
            What do you need{" "}
            <span
              style={{ fontFamily: "var(--font-libre-caslon)" }}
              className="italic text-brand"
            >
              cleaned
            </span>{" "}
            today?
          </h1>
          <p
            className="mt-6 md:mt-8 mx-auto max-w-2xl text-[17px] md:text-[19px] text-ink-soft leading-[1.55]"
            data-fade-in
            style={{ animationDelay: "160ms" }}
          >
            Our specialty is upholstery, sofa, carpet, and mattress cleaning — we also do full-home
            house cleaning when you need it. Pick a track below.
          </p>
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12px] text-ink-soft uppercase tracking-[0.16em] font-semibold"
            data-fade-in
            style={{ animationDelay: "240ms" }}
          >
            <span
              className="inline-flex items-center gap-1"
              aria-label="5 of 5 stars"
              style={{ color: "var(--brand)" }}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" aria-hidden />
              ))}
              <span className="ml-2 text-ink tnum">top-rated</span>
            </span>
            <span className="text-muted-light hidden sm:inline">·</span>
            <span>Licensed · Bonded · Insured</span>
            <span className="text-muted-light hidden sm:inline">·</span>
            <a
              href={`tel:${business.phoneE164}`}
              className="inline-flex items-center gap-1.5 text-brand-deep hover:text-brand transition tnum"
            >
              <Phone size={13} strokeWidth={1.8} aria-hidden />
              {business.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Specialty tracks — Stitch-style editorial cards */}
      <main className="flex-1">
        <section
          data-section
          className="bg-surface-container-lowest"
          aria-label="Choose a service track"
        >
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
              <div className="lg:col-span-6">
                <p className="text-eyebrow">Curated specialties</p>
                <h2
                  className="text-display mt-6 text-[34px] md:text-[48px] lg:text-[56px]"
                >
                  Two services. One{" "}
                  <span
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="italic text-brand"
                  >
                    obsession
                  </span>{" "}
                  with detail.
                </h2>
              </div>
              <p className="lg:col-span-5 lg:col-start-8 text-[17px] text-ink-soft leading-[1.65] self-end">
                Tailored approaches for every aspect of your sanctuary — from delicate upholstery
                restoration to full-home curation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-7 md:gap-9">
              <Link
                href="/upholstery-cleaning"
                className="group relative aspect-[4/5] md:aspect-[3/4] rounded-xl overflow-hidden"
                data-fade-in
                style={{ animationDelay: "120ms" }}
              >
                <Image
                  src="/images/placeholder.svg"
                  alt="Acme Local Services technician performing hot-water extraction on a fabric sofa in a local home"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(30,27,24,0.85) 0%, rgba(30,27,24,0.18) 50%, rgba(30,27,24,0) 78%)",
                  }}
                  aria-hidden
                />
                <span
                  className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-eyebrow"
                  style={{
                    background: "var(--brand-fixed)",
                    color: "var(--brand-deep)",
                    fontSize: "10px",
                  }}
                >
                  Our specialty · 01
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                  <div className="glass rounded-xl p-6 md:p-7">
                    <div className="flex items-center gap-3 mb-4 text-brand-deep">
                      <Sofa size={20} strokeWidth={1.6} aria-hidden />
                      <span className="text-eyebrow" style={{ fontSize: "10px" }}>
                        Furniture &amp; Fabric
                      </span>
                    </div>
                    <h3 className="text-display text-[28px] md:text-[36px] leading-[1.05] mb-3">
                      Upholstery Cleaning
                    </h3>
                    <p className="text-[15px] text-ink-soft leading-[1.6] mb-5">
                      Sofas, sectionals, carpets, mattresses, rugs, leather, and auto interiors.
                      Hot-water extraction, fiber-matched method.
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-brand-deep font-semibold text-[11px] uppercase tracking-[0.14em]">
                      Get a quote
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                </div>
              </Link>

              <Link
                href="/house-cleaning"
                className="group relative aspect-[4/5] md:aspect-[3/4] rounded-xl overflow-hidden"
                data-fade-in
                style={{ animationDelay: "200ms" }}
              >
                <Image
                  src="/images/placeholder.svg"
                  alt="Acme Local Services team member with branded MC polo and gloves, ready for house cleaning in your city"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(30,27,24,0.85) 0%, rgba(30,27,24,0.18) 50%, rgba(30,27,24,0) 78%)",
                  }}
                  aria-hidden
                />
                <span
                  className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-eyebrow"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    color: "var(--brand-deep)",
                    fontSize: "10px",
                  }}
                >
                  Core service · 02
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                  <div className="glass rounded-xl p-6 md:p-7">
                    <div className="flex items-center gap-3 mb-4 text-brand-deep">
                      <Home size={20} strokeWidth={1.6} aria-hidden />
                      <span className="text-eyebrow" style={{ fontSize: "10px" }}>
                        Home Interior
                      </span>
                    </div>
                    <h3 className="text-display text-[28px] md:text-[36px] leading-[1.05] mb-3">
                      House Cleaning
                    </h3>
                    <p className="text-[15px] text-ink-soft leading-[1.6] mb-5">
                      Standard, deep, move-in/out, post-construction, Airbnb turnover. Recurring
                      weekly, bi-weekly, or one-time.
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-brand-deep font-semibold text-[11px] uppercase tracking-[0.14em]">
                      Get a quote
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
