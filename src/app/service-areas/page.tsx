import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone, Clock, Compass } from "lucide-react";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ServiceAreaMapClient } from "@/components/ServiceAreaMapClient";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { locations } from "@/content/locations";
import { serviceZones } from "@/content/service-area";
import { business } from "@/content/business";
import { buildMetadata } from "@/lib/seo";
import {
  localBusinessSchema,
  organizationSchema,
  breadcrumbSchema,
  placeSchema,
  faqPageSchema,
} from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Service Areas",
  description: `Licensed cleaning service covering ${business.areasServed.join(", ")} and the surrounding area within a ${business.geo.radiusMiles}-mile radius. Same-week availability.`,
  path: "/service-areas",
  keywords: [
    "cleaning service areas",
    "local cleaning service",
    "house cleaning near me",
    `${business.brand} coverage`,
  ],
});

const primaryCity = locations.find((l) => l.isPrimary) ?? locations[0];
const primaryNeighborhoods = primaryCity?.neighborhoods ?? [];
const neighborhoodZones = serviceZones.filter((z) => z.tier === "neighborhood");
const otherCities = locations.filter((l) => l.slug !== primaryCity?.slug);

// TODO: replace with real coverage FAQs for your service area.
const areaFaqs = [
  {
    q: `Do you serve all of ${primaryCity?.city}?`,
    a: `Yes. ${primaryCity?.city} is our most frequent service area. We do recurring weekly and bi-weekly house cleaning, deep cleaning between tenants, and upholstery cleaning across every neighborhood.`,
  },
  {
    q: "What's your typical response time?",
    a: "Most quote requests get a response within an hour during business hours, and same-week booking is typical inside our coverage radius.",
  },
  {
    q: "Do you charge a travel surcharge?",
    a: `No. Anywhere within our ${business.geo.radiusMiles}-mile radius is flat-rate. Pricing is based on the work, not the drive.`,
  },
  {
    q: "How quickly can you start a recurring schedule?",
    a: "Most recurring clients begin within 7–10 days of their initial quote. We usually run a one-time deep clean first to set a clean baseline, then start a weekly, bi-weekly, or every-4-weeks schedule with the same team every visit.",
  },
  {
    q: "Do you serve outside your listed radius?",
    a: `Sometimes — areas right at the edge of the ${business.geo.radiusMiles}-mile circle are often reachable. Call ${business.phone} and we'll confirm coverage or refer you to a partner.`,
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          organizationSchema(),
          ...locations.map((l) => placeSchema(l)),
          faqPageSchema(areaFaqs),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Service Areas", url: `${business.url}/service-areas` },
          ]),
        ]}
      />
      <Masthead />
      <main className="flex-1">
        {/* HERO */}
        <section
          className="relative -mt-[80px] isolate min-h-[80vh] flex items-center overflow-hidden"
          style={{ background: "var(--surface)" }}
        >
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/placeholder.svg"
              alt={`${business.brand} service area`}
              fill
              priority
              sizes="100vw"
              quality={92}
              className="object-cover object-center"
            />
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
            <span
              className="glass inline-flex items-center gap-2 px-5 py-2 text-eyebrow mb-8"
              style={{ borderRadius: "999px" }}
              data-fade-in
            >
              <Compass size={13} strokeWidth={1.8} aria-hidden />
              Coverage · {business.geo.radiusMiles}-mile radius
            </span>
            <h1
              className="text-display mx-auto max-w-[20ch] text-[40px] sm:text-[56px] md:text-[76px] lg:text-[88px]"
              data-fade-in
              style={{ animationDelay: "80ms" }}
            >
              We clean your area, one{" "}
              <span
                style={{ fontFamily: "var(--font-libre-caslon)" }}
                className="italic text-brand"
              >
                neighborhood
              </span>{" "}
              at a time.
            </h1>
            <p
              className="mt-7 md:mt-9 mx-auto max-w-3xl text-[17px] md:text-[19px] text-ink-soft leading-[1.55]"
              data-fade-in
              style={{ animationDelay: "160ms" }}
            >
              {locations.length} primary cities · {primaryNeighborhoods.length} {primaryCity?.city}{" "}
              neighborhoods · {business.geo.radiusMiles}-mile coverage circle. Same-week
              availability, no travel surcharge.
            </p>
            <div
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
              data-fade-in
              style={{ animationDelay: "240ms" }}
            >
              <Link href="/contact" className="btn btn-primary">
                Check coverage for your address
              </Link>
              <a href={`tel:${business.phoneE164}`} className="btn btn-outline">
                <Phone size={15} strokeWidth={1.75} aria-hidden />
                <span className="tnum">{business.phone}</span>
              </a>
            </div>
          </div>
        </section>

        <TrustStrip />

        {/* INTERACTIVE MAP */}
        <section data-section className="bg-surface-container-lowest" aria-labelledby="map-title">
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 mb-10 md:mb-14">
              <div className="lg:col-span-6">
                <p className="text-eyebrow">01 · Coverage map</p>
                <h2
                  id="map-title"
                  className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
                >
                  Every pin is a city or{" "}
                  <span
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="italic text-brand"
                  >
                    neighborhood we serve.
                  </span>
                </h2>
              </div>
              <p className="lg:col-span-5 lg:col-start-8 self-end text-[16px] md:text-[17px] text-ink-soft leading-[1.65]">
                Click any primary-city pin to open its dedicated location page with pricing,
                neighborhoods covered, and city-specific FAQs. Smaller pins are neighborhoods
                inside our coverage radius.
              </p>
            </div>
            <div
              className="relative rounded-xl overflow-hidden border border-[rgba(74,49,77,0.08)]"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <ServiceAreaMapClient />
            </div>
          </div>
        </section>

        {/* PRIMARY CITIES GRID */}
        <section
          data-section
          className="bg-surface-container-low"
          aria-labelledby="primary-cities-title"
        >
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
              <div className="lg:col-span-6">
                <p className="text-eyebrow">02 · Primary cities</p>
                <h2
                  id="primary-cities-title"
                  className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
                >
                  {locations.length} cities, one consistent team.
                </h2>
              </div>
              <p className="lg:col-span-5 lg:col-start-8 self-end text-[16px] text-ink-soft leading-[1.65]">
                Each city is its own market with its own scheduling rhythm and average home size.
                Tap a card for local pricing and neighborhoods.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
              {locations.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="group block bg-surface-container-lowest rounded-xl overflow-hidden border border-[rgba(74,49,77,0.05)] transition-shadow duration-500 hover:shadow-[var(--shadow-elevated)] h-full"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={"/images/placeholder.svg"}
                        alt={`${loc.city}, ${loc.state} — ${business.brand} service area`}
                        fill
                        sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw"
                        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to top, rgba(30,27,24,0.55) 0%, rgba(30,27,24,0) 60%)",
                        }}
                        aria-hidden
                      />
                      {loc.isPrimary && (
                        <span
                          className="absolute top-4 left-4 px-3 py-1 rounded-full text-eyebrow"
                          style={{
                            background: "var(--brand-fixed)",
                            color: "var(--brand-deep)",
                            fontSize: "9px",
                          }}
                        >
                          Primary
                        </span>
                      )}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3
                          className="text-display text-white text-[22px] md:text-[24px] leading-tight"
                        >
                          {loc.city}
                        </h3>
                        <p className="text-white/75 text-[10px] uppercase tracking-[0.18em] mt-1 font-semibold">
                          {loc.state} · {loc.zip}
                        </p>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-[12px] text-ink-soft leading-[1.55] line-clamp-2">
                        {loc.neighborhoods.slice(0, 4).join(" · ")}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-[10px] text-muted uppercase tracking-[0.14em] font-semibold">
                          {loc.neighborhoods.length} neighborhoods
                        </span>
                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.7}
                          className="text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden
                        />
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PRIMARY-CITY NEIGHBORHOODS DEEP-DIVE */}
        <section
          data-section
          className="bg-surface-container-lowest"
          aria-labelledby="primary-neighborhoods-title"
        >
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
              <div className="lg:col-span-7">
                <p className="text-eyebrow">03 · {primaryCity?.city} neighborhoods</p>
                <h2
                  id="primary-neighborhoods-title"
                  className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
                >
                  {primaryNeighborhoods.length}{" "}
                  <span
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="italic text-brand"
                  >
                    {primaryCity?.city}
                  </span>{" "}
                  neighborhoods, regularly served.
                </h2>
              </div>
              <p className="lg:col-span-5 lg:col-start-8 self-end text-[16px] text-ink-soft leading-[1.65]">
                Every neighborhood is in our regular rotation — same response time, same
                flat-rate pricing, same team.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {primaryNeighborhoods.map((n) => {
                const zone = neighborhoodZones.find((z) => z.name === n);
                return (
                  <li key={n}>
                    <div
                      id={`neighborhood-${n.toLowerCase().replace(/\s+/g, "-")}`}
                      className="group relative flex items-start gap-3 p-5 rounded-xl bg-surface-container-low border border-[rgba(74,49,77,0.05)] transition-colors hover:bg-surface-container hover:border-[rgba(74,49,77,0.12)]"
                    >
                      <MapPin
                        size={15}
                        strokeWidth={1.8}
                        className="text-brand mt-0.5 flex-shrink-0"
                        aria-hidden
                      />
                      <div className="min-w-0">
                        <div
                          style={{ fontFamily: "var(--font-libre-caslon)" }}
                          className="text-[18px] text-ink leading-tight"
                        >
                          {n}
                        </div>
                        {zone && (
                          <div className="text-[10px] text-muted tnum uppercase tracking-[0.14em] mt-1 font-semibold">
                            {zone.geo.lat.toFixed(2)}, {zone.geo.lng.toFixed(2)}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-9 text-[13px] text-muted text-center">
              Don&apos;t see your neighborhood?{" "}
              <a
                href={`tel:${business.phoneE164}`}
                className="text-brand-deep font-medium underline underline-offset-4 hover:text-brand"
              >
                Call {business.phone}
              </a>{" "}
              and we&apos;ll confirm coverage in under a minute.
            </p>
          </div>
        </section>

        {/* OTHER CITIES DEEP-DIVE */}
        <section
          data-section
          className="bg-surface-container-low"
          aria-labelledby="other-cities-title"
        >
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
              <div className="lg:col-span-6">
                <p className="text-eyebrow">04 · Other cities</p>
                <h2
                  id="other-cities-title"
                  className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
                >
                  Every community we serve, by name.
                </h2>
              </div>
              <p className="lg:col-span-5 lg:col-start-8 self-end text-[16px] text-ink-soft leading-[1.65]">
                Across our {locations.length} primary cities, each community is handled by a team
                familiar with the parking, building access, and the homes themselves.
              </p>
            </div>

            <div className="space-y-12 md:space-y-16">
              {otherCities.map((loc) => (
                <div
                  key={loc.slug}
                  className="grid md:grid-cols-12 gap-8 md:gap-12 pb-12 md:pb-16 border-b border-[rgba(74,49,77,0.08)] last:border-b-0 last:pb-0"
                >
                  <div className="md:col-span-4">
                    <p className="text-[10px] text-muted uppercase tracking-[0.18em] font-semibold mb-3">
                      {loc.state} · {loc.zip}
                    </p>
                    <h3 className="text-display text-[28px] md:text-[36px] leading-[1.1] mb-4">
                      {loc.city}
                    </h3>
                    <p className="text-[14.5px] text-ink-soft leading-[1.65] mb-5">{loc.blurb}</p>
                    <p className="text-[12px] text-muted uppercase tracking-[0.14em] font-semibold mb-2">
                      Landmarks
                    </p>
                    <p className="text-[13px] text-ink-soft mb-6">
                      {loc.landmarks.join(" · ")}
                    </p>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1.5 text-brand font-semibold text-[11px] uppercase tracking-[0.16em] hover:text-brand-deep"
                    >
                      View {loc.city} page
                      <ArrowUpRight
                        size={13}
                        strokeWidth={2}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </Link>
                  </div>
                  <ul className="md:col-span-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 self-start">
                    {loc.neighborhoods.map((n) => (
                      <li
                        key={n}
                        className="flex items-center gap-2.5 text-[14.5px] text-ink"
                      >
                        <span
                          className="inline-block w-1 h-1 rounded-full bg-brand"
                          aria-hidden
                        />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COVERAGE PROMISE */}
        <section
          data-section
          className="bg-surface-container-lowest"
          aria-labelledby="promise-title"
        >
          <div className="shell">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-eyebrow">05 · Coverage promise</p>
              <h2
                id="promise-title"
                className="text-display mt-7 text-[36px] md:text-[48px] lg:text-[56px] leading-[1.1]"
              >
                {business.geo.radiusMiles}-mile radius from our base.{" "}
                <span
                  style={{ fontFamily: "var(--font-libre-caslon)" }}
                  className="italic text-brand"
                >
                  Flat-rate, every time.
                </span>
              </h2>
              <p className="mt-7 text-[17px] md:text-[18px] text-ink-soft leading-[1.65]">
                Within our coverage circle, the rules are simple: same-week availability for most
                bookings, no travel surcharge, and the same team every visit for recurring clients.
              </p>
              <div className="mt-12 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div>
                  <div
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="text-brand-deep text-[36px] md:text-[44px] leading-none tnum"
                  >
                    {business.geo.radiusMiles}
                  </div>
                  <div className="mt-3 text-[10px] text-muted uppercase tracking-[0.18em] font-semibold">
                    Mile radius
                  </div>
                </div>
                <div>
                  <div
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="text-brand-deep text-[36px] md:text-[44px] leading-none tnum"
                  >
                    {locations.length}
                  </div>
                  <div className="mt-3 text-[10px] text-muted uppercase tracking-[0.18em] font-semibold">
                    Primary cities
                  </div>
                </div>
                <div>
                  <div
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="text-brand-deep text-[36px] md:text-[44px] leading-none tnum"
                  >
                    {primaryNeighborhoods.length}+
                  </div>
                  <div className="mt-3 text-[10px] text-muted uppercase tracking-[0.18em] font-semibold">
                    Neighborhoods
                  </div>
                </div>
              </div>
              <div className="mt-12 inline-flex items-center gap-3 px-5 py-3 rounded-full bg-surface-container-low border border-[rgba(74,49,77,0.08)]">
                <Clock size={14} strokeWidth={1.8} className="text-brand" aria-hidden />
                <span className="text-[13px] text-ink-soft">
                  Quote response within{" "}
                  <span className="font-semibold text-brand-deep">60 minutes</span> during business
                  hours
                </span>
              </div>
            </div>
          </div>
        </section>

        <FAQ
          items={areaFaqs}
          eyebrow="Frequently asked"
          title="Coverage questions, answered."
        />

        <CTA
          eyebrow="Get a quote"
          title="Your neighborhood, ready when you are."
          body="Fixed-price quote within an hour during business hours. No obligation, no travel surcharge, no high-pressure sales."
        />
      </main>
      <Footer />
    </>
  );
}
