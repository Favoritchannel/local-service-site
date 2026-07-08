import Image from "next/image";
import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { Award, Users, MapPin, Star } from "lucide-react";
import { business, yearsInBusiness } from "@/content/business";
import { buildMetadata } from "@/lib/seo";
import { localBusinessSchema, organizationSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: `About — ${business.city} Cleaning Company`,
  description: `Local cleaning company founded by ${business.owner.name} in ${business.foundingYear}. ${yearsInBusiness()} years experience and a ${business.teamSize}-person team.`,
  path: "/about",
});

export default function AboutPage() {
  const years = yearsInBusiness();

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "About", url: `${business.url}/about` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: business.owner.name,
            jobTitle: business.owner.role,
            worksFor: { "@id": `${business.url}#organization` },
          },
        ]}
      />
      <Masthead />
      <main className="flex-1">
        <section className="relative -mt-[80px] pt-32 md:pt-36 pb-16 md:pb-24 bg-surface-container-low">
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span
                  className="glass inline-block px-4 py-1.5 text-eyebrow mb-7"
                  style={{ borderRadius: "999px", fontSize: "10px" }}
                >
                  About {business.brand}
                </span>
                <h1 className="text-display text-[40px] md:text-[60px] lg:text-[72px] leading-[1.04]">
                  A local cleaning company built on{" "}
                  <span style={{ fontFamily: "var(--font-libre-caslon)" }} className="italic text-brand">
                    consistency
                  </span>
                  .
                </h1>
                <p className="mt-6 text-[16px] md:text-[17px] text-ink-soft leading-relaxed max-w-2xl">
                  {business.brand} was founded in {business.foundingYear} by {business.owner.name} with a
                  simple idea: the cheapest cleaner is not the same as the most consistent one. {years}{" "}
                  years later, we&apos;re a {business.teamSize}-person team serving {business.city} and the
                  surrounding area. Our recurring clients stay with us for years — that&apos;s the metric we
                  measure ourselves by.
                </p>
                <div className="mt-9 flex flex-col sm:flex-row gap-3">
                  <Link href="/contact" className="btn btn-primary">
                    Get a quote
                  </Link>
                  <Link href="/reviews" className="btn btn-outline">
                    Read reviews
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 relative aspect-[3/4] rounded-lg overflow-hidden bg-accent-beige-soft">
                <Image
                  src="/images/placeholder.svg"
                  alt={`${business.owner.name} and team — ${business.brand}`}
                  fill
                  sizes="(min-width:1024px) 42vw, 100vw"
                  style={{ objectPosition: "50% 35%" }}
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <TrustStrip />

        <section data-section className="bg-bg">
          <div className="shell">
            <div className="grid md:grid-cols-3 gap-px bg-border">
              <div className="bg-bg p-8 md:p-10">
                <div className="w-12 h-12 rounded-full bg-accent-beige flex items-center justify-center text-brand mb-5">
                  <Award size={22} strokeWidth={1.6} aria-hidden />
                </div>
                <h2 className="text-[20px] font-semibold tracking-tight">{years} years in business</h2>
                <p className="mt-3 text-[14.5px] text-muted leading-relaxed">
                  Founded {business.foundingYear} in {business.city}. A consistent, checklist-driven process on
                  every job.
                </p>
              </div>
              <div className="bg-bg p-8 md:p-10">
                <div className="w-12 h-12 rounded-full bg-accent-beige flex items-center justify-center text-brand mb-5">
                  <Users size={22} strokeWidth={1.6} aria-hidden />
                </div>
                <h2 className="text-[20px] font-semibold tracking-tight">{business.teamSize}-person team</h2>
                <p className="mt-3 text-[14.5px] text-muted leading-relaxed">
                  Every team member is background-checked and trained on our standards. Same team every visit
                  for recurring clients.
                </p>
              </div>
              <div className="bg-bg p-8 md:p-10">
                <div className="w-12 h-12 rounded-full bg-accent-beige flex items-center justify-center text-brand mb-5">
                  <Star size={22} strokeWidth={1.6} aria-hidden fill="currentColor" />
                </div>
                <h2 className="text-[20px] font-semibold tracking-tight">Reviewed &amp; trusted</h2>
                <p className="mt-3 text-[14.5px] text-muted leading-relaxed">
                  Real reviews from real clients. We don&apos;t buy them, we earn them.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section data-section className="bg-accent-beige-soft border-t border-border">
          <div className="shell grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="text-eyebrow mb-5">Founder</p>
              <h2 className="text-display text-[28px] md:text-[36px] lg:text-[44px] leading-[1.05]">
                Meet {business.owner.name}.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-[15.5px] text-ink-soft leading-relaxed">
              <p>
                {business.owner.name} started {business.brand} in {business.foundingYear} after noticing the same
                pattern: cleaning companies talked about quality but delivered inconsistency. The same client
                could get a great clean one week and a rushed job the next.
              </p>
              <p>
                The response was structural: build a small team, match the same crew to the same recurring
                clients every visit, bring fresh supplies to every job (no cross-contamination between homes),
                and follow a consistent checklist across every surface.
              </p>
              <p>
                {years} years later, {business.brand} serves {business.city} and the surrounding area — house
                cleaning, deep cleaning, move-in/out, post-construction, rental turnover, plus a growing
                upholstery / sofa / mattress / leather / small-furniture practice. Every job carries the same
                100% satisfaction guarantee.
              </p>
              <div className="pt-3 flex items-start gap-3 text-[14px]">
                <MapPin size={16} strokeWidth={1.7} className="text-brand mt-1" aria-hidden />
                <div>
                  <div className="font-medium">{business.address.street}</div>
                  <div className="text-muted">
                    {business.address.city}, {business.address.region} {business.address.postalCode}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ReviewsCarousel />
        <ServiceAreaSection />
      </main>
      <Footer />
    </>
  );
}
