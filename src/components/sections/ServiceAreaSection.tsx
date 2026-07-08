import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { ServiceAreaMapClient } from "@/components/ServiceAreaMapClient";
import { locations } from "@/content/locations";
import { ArrowUpRight } from "lucide-react";

interface ServiceAreaSectionProps {
  eyebrow?: string;
  title?: string;
  indexLabel?: string;
}

export function ServiceAreaSection({
  eyebrow = "Service area",
  title = "30-mile coverage across Your City and the surrounding area.",
  indexLabel = "07",
}: ServiceAreaSectionProps) {
  return (
    <section
      id="service-area"
      data-section
      className="bg-surface-container-lowest"
    >
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-10 mb-10 md:mb-14">
          <div className="lg:col-span-6">
            <SectionLabel index={indexLabel} label={eyebrow} />
            <h2 className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]">
              {title}
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-[16px] md:text-[17px] text-ink-soft leading-[1.65] self-end">
            Click any city pin to view local pricing, neighborhoods served, and city-specific FAQs.
            We cover {locations.length} primary cities plus many neighborhoods within a
            coverage radius from your base —{" "}
            <Link
              href="/service-areas"
              className="text-brand-deep font-medium underline underline-offset-4 hover:text-brand"
            >
              see the complete area guide
            </Link>
            .
          </p>
        </div>

        {/* Glass-framed map */}
        <div
          className="relative rounded-xl overflow-hidden border border-[rgba(74,49,77,0.08)]"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div
            className="absolute top-4 left-4 z-[400] glass px-3 py-1.5 rounded-full text-eyebrow pointer-events-none"
            style={{ borderRadius: "999px", fontSize: "10px" }}
          >
            Coverage · 30-mile radius
          </div>
          <ServiceAreaMapClient />
        </div>

        <ul className="mt-10 grid sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {locations.map((loc) => (
            <li key={loc.slug}>
              <Link
                href={`/locations/${loc.slug}`}
                className="group flex items-center justify-between p-5 md:p-6 rounded-xl bg-surface-container-low border border-[rgba(74,49,77,0.05)] hover:bg-surface-container hover:border-[rgba(74,49,77,0.12)] transition-colors"
              >
                <div>
                  <div
                    className="text-display text-[20px] text-ink leading-tight"
                  >
                    {loc.city}
                  </div>
                  <div className="text-[11px] text-muted tnum uppercase tracking-[0.14em] mt-1">
                    {loc.state} · {loc.zip}
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.6}
                  className="text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
