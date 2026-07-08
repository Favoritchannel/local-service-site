import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { type ServiceItem, formatPrice } from "@/content/services";
import { ArrowUpRight } from "lucide-react";

interface PricingProps {
  eyebrow: string;
  title: string;
  services: ServiceItem[];
}

export function Pricing({ eyebrow, title, services }: PricingProps) {
  return (
    <section
      id="pricing"
      data-section
      aria-labelledby="pricing-title"
      className="bg-surface-container-low"
    >
      <div className="shell">
        <div className="max-w-2xl mb-14 md:mb-20">
          <SectionLabel index="02" label={eyebrow} />
          <h2
            id="pricing-title"
            className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
          >
            {title}
          </h2>
          <p className="mt-6 text-[17px] text-ink-soft leading-[1.65]">
            Transparent pricing across two models. Standard, Deep, Move-In/Out, Sofa, Mattress, Rug
            and Airbnb services are <span className="font-semibold text-ink">flat-rate</span> —
            fixed quote in writing before any work begins. Post-Construction and Office cleaning
            are <span className="font-semibold text-ink">hourly</span>, charged per cleaner per
            hour ($60–$70/hr/cleaner). Both confirmed before the visit, no surprises.
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[var(--shadow-soft)]">
          <ul className="divide-y divide-[rgba(74,49,77,0.06)]">
            {services.map((s) => (
              <li
                key={s.key}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-7 md:px-10 py-6 md:py-7 transition-colors hover:bg-surface-container-low/60"
              >
                <div className="flex-1">
                  <div
                    className="text-display text-[20px] md:text-[24px] leading-tight text-ink"
                  >
                    {s.name}
                  </div>
                  <div className="text-[14px] text-ink-soft mt-1 leading-relaxed">
                    {s.description}
                  </div>
                </div>
                <div className="flex items-center gap-7 md:gap-10 shrink-0">
                  <div className="text-right">
                    <div className="tnum font-semibold text-brand-deep text-[18px]">
                      {formatPrice(s)}
                    </div>
                    <div className="text-[11px] text-muted tnum uppercase tracking-[0.14em] mt-0.5">
                      {s.pricingModel === "hourly"
                        ? "Hourly · per cleaner"
                        : `${s.durationHours.min}–${s.durationHours.max} hrs`}
                    </div>
                  </div>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-[11px] font-semibold text-brand hover:text-brand-deep inline-flex items-center gap-1.5 group uppercase tracking-[0.14em]"
                  >
                    Details
                    <ArrowUpRight
                      size={13}
                      strokeWidth={2}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-7 text-[13px] text-muted">
          * Prices reflect typical starting cost. Final quote depends on home size, frequency, and
          add-ons. Get an instant estimate with our&nbsp;
          <Link
            href="/contact"
            className="underline underline-offset-4 text-brand-deep hover:text-brand"
          >
            quote form
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
