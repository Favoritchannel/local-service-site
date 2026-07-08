import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTA } from "@/components/sections/CTA";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { FAQ } from "@/components/sections/FAQ";
import { locations, getLocationBySlug } from "@/content/locations";
import { houseServices, upholsteryServices } from "@/content/services";
import { houseFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";
import {
  localBusinessSchema,
  organizationSchema,
  locationBusinessSchema,
  placeSchema,
  faqPageSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import { business } from "@/content/business";

export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const loc = getLocationBySlug(city);
  if (!loc) return {};
  return buildMetadata({
    title: `House & Upholstery Cleaning in ${loc.city}, ${loc.state}`,
    description: `Top-rated cleaning in ${loc.city}, ST — house, deep, upholstery, mattress and carpet extraction. top-rated. Call (555) 123-4567.`,
    path: `/locations/${loc.slug}`,
    keywords: [
      `cleaning service ${loc.city}`,
      `house cleaning ${loc.city}`,
      `upholstery cleaning ${loc.city}`,
      `deep cleaning ${loc.city}`,
      "Acme Local Services",
    ],
  });
}

export default async function LocationPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const loc = getLocationBySlug(city);
  if (!loc) notFound();

  const cityFaqs = [
    {
      q: `Do you offer cleaning services in ${loc.city}, {loc.state}?`,
      a: `Yes — ${loc.city} is part of our regular service area. We serve all ${loc.neighborhoods.length} of ${loc.city}'s major neighborhoods including ${loc.neighborhoods.slice(0, 4).join(", ")}, and more. Most ${loc.city} clients book recurring weekly or bi-weekly cleaning, with deep cleans seasonally.`,
    },
    {
      q: `How much does house cleaning cost in ${loc.city}?`,
      a: `Standard cleaning in ${loc.city} typically runs $200–$300 per visit for a 1,500–2,500 sq ft home. Deep cleaning starts at $300 (averaging $600–$700 for medium homes). Pricing is fixed before any work begins. Get a quote in under an hour by calling (555) 123-4567.`,
    },
    ...houseFaqs.slice(0, 4),
  ];

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          locationBusinessSchema(loc),
          organizationSchema(),
          placeSchema(loc),
          faqPageSchema(cityFaqs),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Locations", url: `${business.url}/locations` },
            { name: loc.city, url: `${business.url}/locations/${loc.slug}` },
          ]),
        ]}
      />
      <Masthead />
      <main className="flex-1">
        <section className="relative -mt-[80px] pt-32 md:pt-36 pb-16 md:pb-24 bg-surface-container-low">
          <div className="shell">
            <nav
              className="mb-10 text-[11px] text-muted flex items-center gap-2 uppercase tracking-[0.14em] font-semibold"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
              <span aria-hidden>·</span>
              <Link href="/locations" className="hover:text-brand">
                Locations
              </Link>
              <span aria-hidden>·</span>
              <span className="text-brand-deep">{loc.city}</span>
            </nav>

            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <span
                  className="glass inline-flex items-center gap-2 px-4 py-1.5 text-eyebrow mb-7"
                  style={{ borderRadius: "999px", fontSize: "10px" }}
                >
                  <MapPin size={12} strokeWidth={1.8} aria-hidden />
                  <span>
                    {loc.city}, {loc.state}
                  </span>
                  {loc.isPrimary && (
                    <span className="text-brand-deep">· Primary service area</span>
                  )}
                </span>
                <h1 className="text-display text-[40px] md:text-[60px] lg:text-[72px] leading-[1.04]">
                  House &amp; upholstery cleaning in{" "}
                  <span style={{ fontFamily: "var(--font-libre-caslon)" }} className="italic text-brand">
                    {loc.city}
                  </span>
                  .
                </h1>
                <p className="mt-6 text-[16px] md:text-[17px] text-ink-soft leading-relaxed max-w-2xl">{loc.blurb}</p>
                <div className="mt-9 flex flex-col sm:flex-row gap-3">
                  <Link href="/contact" className="btn btn-primary">
                    Get a {loc.city} quote
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
                  </Link>
                  <a href={`tel:${business.phoneE164}`} className="btn btn-outline">
                    <Phone size={15} strokeWidth={1.75} aria-hidden />
                    <span className="tnum">{business.phone}</span>
                  </a>
                </div>
              </div>

              <div
                className="lg:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden"
                style={{ boxShadow: "var(--shadow-elevated)" }}
              >
                <Image
                  src={"/images/placeholder.svg"}
                  alt={`Bright, professionally cleaned interior in a ${loc.city}, ST home`}
                  fill
                  priority
                  sizes="(min-width:1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section data-section className="bg-bg">
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <p className="text-eyebrow mb-5">Neighborhoods served</p>
                <h2 className="text-display text-[28px] md:text-[36px] lg:text-[44px] leading-[1.05]">
                  Every {loc.city} neighborhood, covered.
                </h2>
                <ul className="mt-9 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-[14.5px] text-ink-soft">
                  {loc.neighborhoods.map((n) => (
                    <li key={n} className="flex items-center gap-2">
                      <span className="inline-block w-1 h-1 rounded-full bg-brand" aria-hidden />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <aside className="lg:col-span-4 lg:col-start-9">
                <div className="bg-accent-beige-soft border border-border rounded-lg p-7">
                  <p className="text-eyebrow mb-3">Nearby</p>
                  <p className="text-[14px] text-ink-soft leading-relaxed">
                    Notable in {loc.city}: {loc.landmarks.join(", ")}.
                  </p>
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-[12px] uppercase tracking-[0.1em] text-brand-deep font-semibold mb-3">
                      Other cities we serve
                    </p>
                    <ul className="space-y-1.5">
                      {locations
                        .filter((l) => l.slug !== loc.slug)
                        .slice(0, 4)
                        .map((l) => (
                          <li key={l.slug}>
                            <Link href={`/locations/${l.slug}`} className="text-[14px] hover:text-brand">
                              {l.city} →
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <ServicesGrid
          eyebrow="Services in this area"
          title={`House cleaning in ${loc.city}`}
          lead={`Standard recurring, deep cleaning, move-in/out, post-construction, Airbnb turnover, and office cleaning — all available in ${loc.city} and surrounding neighborhoods.`}
          services={houseServices}
          indexLabel="01"
        />
        <ServicesGrid
          eyebrow="Upholstery in this area"
          title={`Upholstery & carpet in ${loc.city}`}
          lead={`Sofa, mattress, carpet, rug, leather, and auto interior cleaning — mobile to your ${loc.city} home or office.`}
          services={upholsteryServices}
          indexLabel="02"
        />
        <section data-section className="bg-accent-beige-soft border-t border-border">
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 mb-10">
              <div className="lg:col-span-5">
                <p className="text-eyebrow mb-5">Popular requests</p>
                <h2 className="text-display text-[28px] md:text-[36px] lg:text-[44px] leading-[1.05]">
                  What {loc.city} clients book most often.
                </h2>
              </div>
              <p className="lg:col-span-6 lg:col-start-7 text-[15.5px] text-ink-soft leading-relaxed self-end">
                If you came here searching for a specific job, these are the highest-intent services clients in {loc.city}
                most often ask us about first.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...houseServices.slice(0, 3), ...upholsteryServices.slice(0, 1)].map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="bg-bg border border-border rounded-lg p-5 hover:border-brand transition-colors"
                >
                  <div className="text-[15px] font-semibold">{service.shortName}</div>
                  <div className="mt-2 text-[13px] text-muted leading-relaxed">{service.description}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <ReviewsCarousel />
        <FAQ items={cityFaqs} />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
