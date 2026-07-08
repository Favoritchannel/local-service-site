import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Phone } from "lucide-react";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CTA } from "@/components/sections/CTA";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { Areas } from "@/components/sections/Areas";
import { FAQ } from "@/components/sections/FAQ";
import { services, getServiceBySlug, formatPrice } from "@/content/services";
import { houseFaqs, upholsteryFaqs, serviceFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";
import {
  localBusinessSchema,
  organizationSchema,
  serviceSchema,
  faqPageSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import { business } from "@/content/business";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.shortName} Your City and the surrounding area`,
    description: service.description,
    path: `/services/${service.slug}`,
    keywords: [service.name, service.shortName, "Your City", "Springfield", "your metro area", "Acme Local Services"],
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const faqs = serviceFaqs[service.slug] ?? (service.category === "house" ? houseFaqs : upholsteryFaqs);
  const related = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          organizationSchema(),
          serviceSchema(service),
          faqPageSchema(faqs),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            {
              name: service.category === "house" ? "House Cleaning" : "Upholstery Cleaning",
              url: `${business.url}/${service.category === "house" ? "house-cleaning" : "upholstery-cleaning"}`,
            },
            { name: service.name, url: `${business.url}/services/${service.slug}` },
          ]),
        ]}
      />
      <Masthead />
      <main className="flex-1">
        {/* Hero — editorial split with service photo */}
        <section className="relative -mt-[80px] pt-32 pb-20 md:pt-36 md:pb-24 bg-surface-container-low">
          <div className="shell">
            <nav
              className="mb-10 text-[11px] text-muted flex items-center gap-2 tnum uppercase tracking-[0.14em] font-semibold"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
              <span aria-hidden>·</span>
              <Link
                href={service.category === "house" ? "/house-cleaning" : "/upholstery-cleaning"}
                className="hover:text-brand"
              >
                {service.category === "house" ? "House cleaning" : "Upholstery"}
              </Link>
              <span aria-hidden>·</span>
              <span className="text-brand-deep">{service.name}</span>
            </nav>

            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-7">
                <span
                  className="glass inline-block px-4 py-1.5 text-eyebrow mb-7"
                  style={{ borderRadius: "999px", fontSize: "10px" }}
                >
                  Service · {service.category === "house" ? "House cleaning" : "Upholstery"}
                </span>
                <h1 className="text-display text-[40px] md:text-[60px] lg:text-[72px] leading-[1.04]">
                  {service.name}
                </h1>
                <p className="mt-7 text-[17px] md:text-[19px] text-ink-soft leading-[1.6] max-w-2xl">
                  {service.longDescription}
                </p>

                <div className="mt-10 flex flex-col sm:flex-row gap-3">
                  <Link href="/contact" className="btn btn-primary">
                    Get a quote
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
                  </Link>
                  <a href={`tel:${business.phoneE164}`} className="btn btn-outline">
                    <Phone size={15} strokeWidth={1.75} aria-hidden />
                    <span className="tnum">{business.phone}</span>
                  </a>
                </div>

                <dl className="mt-12 grid grid-cols-3 gap-6 max-w-xl">
                  <div>
                    <dt className="text-[10px] text-muted uppercase tracking-[0.16em] font-semibold">
                      Starting at
                    </dt>
                    <dd className="tnum font-semibold text-brand-deep text-[22px] mt-1.5">
                      {formatPrice(service)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-muted uppercase tracking-[0.16em] font-semibold">
                      Duration
                    </dt>
                    <dd className="font-semibold text-[22px] tnum mt-1.5">
                      {service.durationHours.min}–{service.durationHours.max}
                      <span className="text-[12px] text-muted ml-1">hrs</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-muted uppercase tracking-[0.16em] font-semibold">
                      Recurring?
                    </dt>
                    <dd className="font-semibold text-[22px] mt-1.5">
                      {service.isRecurring ? "Yes" : "One-time"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div
                className="lg:col-span-5 relative aspect-[4/5] rounded-xl overflow-hidden"
                style={{ boxShadow: "var(--shadow-elevated)" }}
              >
                <Image
                  src={service.photo}
                  alt={service.name}
                  fill
                  priority
                  sizes="(min-width:1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section data-section className="bg-surface-container-lowest">
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="text-eyebrow mb-6">What&apos;s included</p>
                <h2 className="text-display text-[32px] md:text-[44px] lg:text-[52px] leading-[1.08]">
                  Detailed scope,{" "}
                  <span
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="italic text-brand"
                  >
                    no shortcuts.
                  </span>
                </h2>
                <ul className="mt-12 space-y-5">
                  {service.bulletPoints.map((point) => (
                    <li key={point} className="flex gap-4 items-start">
                      <span
                        className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5"
                        style={{
                          background: "var(--brand-fixed)",
                          color: "var(--brand-deep)",
                        }}
                      >
                        <Check size={14} strokeWidth={2.5} aria-hidden />
                      </span>
                      <span className="text-[16px] text-ink leading-[1.65]">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Add-ons block — model-aware */}
                {service.addOnsModel === "list" && service.addOns && service.addOns.length > 0 && (
                  <div className="mt-14 pt-10 border-t border-[rgba(74,49,77,0.08)]">
                    <p className="text-eyebrow mb-6">Available add-ons (paid extra)</p>
                    <p className="text-[14.5px] text-ink-soft leading-[1.65] mb-6 max-w-2xl">
                      Discussed and priced separately at quote stage so the base service stays
                      predictable. Pick any that apply.
                    </p>
                    <ul className="space-y-3 max-w-xl">
                      {service.addOns.map((addOn) => (
                        <li
                          key={addOn}
                          className="flex items-center gap-3 text-[15px] text-ink"
                        >
                          <span
                            className="inline-block w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0"
                            aria-hidden
                          />
                          {addOn}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {service.addOnsModel === "all-included" && (
                  <div
                    className="mt-14 px-7 py-6 rounded-xl"
                    style={{
                      background: "var(--brand-fixed-translucent, rgba(146,109,140,0.08))",
                      border: "1px solid rgba(146,109,140,0.18)",
                    }}
                  >
                    <p className="text-eyebrow mb-2">All tasks included</p>
                    <p className="text-[15px] text-ink-soft leading-[1.6] max-w-2xl">
                      Charged hourly per cleaner at <span className="font-semibold text-ink">${service.fromPrice}/hr</span>.
                      Every task within the agreed scope is included in the hourly rate — no
                      separate add-ons list, no surprise extras at the end of the visit.
                    </p>
                  </div>
                )}
                {service.addOnsModel === "custom" && (
                  <div
                    className="mt-14 px-7 py-6 rounded-xl"
                    style={{
                      background: "var(--brand-fixed-translucent, rgba(146,109,140,0.08))",
                      border: "1px solid rgba(146,109,140,0.18)",
                    }}
                  >
                    <p className="text-eyebrow mb-2">Scoped per booking</p>
                    <p className="text-[15px] text-ink-soft leading-[1.6] max-w-2xl">
                      Add-ons are discussed per turnover at quote stage — fresh linens,
                      toiletries restocking, deeper appliance work, late-checkout sweeps,
                      whatever your listing needs. Confirmed before the visit.
                    </p>
                  </div>
                )}
              </div>

              <aside className="lg:col-span-5">
                <div
                  className="sticky top-28 bg-surface-container-low rounded-xl p-8 md:p-9"
                  style={{ boxShadow: "var(--shadow-soft)" }}
                >
                  <p className="text-eyebrow mb-5">Related services</p>
                  <ul className="space-y-0">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/services/${r.slug}`}
                          className="flex items-center justify-between gap-4 py-4 border-b border-[rgba(74,49,77,0.08)] hover:border-brand group"
                        >
                          <span
                            style={{ fontFamily: "var(--font-libre-caslon)" }}
                            className="text-[18px] text-ink"
                          >
                            {r.name}
                          </span>
                          <ArrowUpRight
                            size={15}
                            strokeWidth={1.7}
                            className="text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-7 border-t border-[rgba(74,49,77,0.08)]">
                    <p className="text-[13px] text-ink-soft leading-relaxed mb-5">
                      Available across Your City, Springfield, Riverside, and the surrounding area.
                    </p>
                    <Link href="/contact" className="btn btn-primary w-full">
                      Get a free quote
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Best fit */}
        <section data-section className="bg-surface-container-low">
          <div className="shell grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-eyebrow mb-6">Best fit</p>
              <h2 className="text-display text-[32px] md:text-[44px] lg:text-[52px] leading-[1.08]">
                When this service is the{" "}
                <span
                  style={{ fontFamily: "var(--font-libre-caslon)" }}
                  className="italic text-brand"
                >
                  right call.
                </span>
              </h2>
              <p className="mt-6 text-[16px] text-ink-soft leading-[1.65]">
                People usually search for {service.searchTerms.slice(0, 3).join(", ")} when they
                need exactly this kind of work done well, not a generic cleaner with a vague
                checklist.
              </p>
            </div>
            <div className="lg:col-span-7 grid md:grid-cols-2 gap-6">
              <div
                className="bg-surface-container-lowest rounded-xl p-7 md:p-8 border border-[rgba(74,49,77,0.05)]"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <h3
                  style={{ fontFamily: "var(--font-libre-caslon)" }}
                  className="text-[22px] text-brand-deep"
                >
                  Ideal for
                </h3>
                <ul className="mt-5 space-y-3.5 text-[15px] text-ink-soft">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2.5 inline-block h-1 w-1 rounded-full bg-brand"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="bg-surface-container-lowest rounded-xl p-7 md:p-8 border border-[rgba(74,49,77,0.05)]"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <h3
                  style={{ fontFamily: "var(--font-libre-caslon)" }}
                  className="text-[22px] text-brand-deep"
                >
                  Book it when
                </h3>
                <ul className="mt-5 space-y-3.5 text-[15px] text-ink-soft">
                  {service.whenToBook.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2.5 inline-block h-1 w-1 rounded-full bg-brand"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ReviewsCarousel filterService={service.category} />
        <Areas />
        <FAQ items={faqs} />
        <CTA defaultService={service.category} />
      </main>
      <Footer />
    </>
  );
}
