import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { locations } from "@/content/locations";
import { ArrowUpRight } from "lucide-react";

export function Areas() {
  return (
    <section
      id="areas"
      data-section
      aria-labelledby="areas-title"
      className="bg-surface-container-lowest"
    >
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-10 mb-12 md:mb-16">
          <div className="lg:col-span-6">
            <SectionLabel index="07" label="Service area" />
            <h2
              id="areas-title"
              className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
            >
              Serving Your City, Springfield &amp;{" "}
              <span
                style={{ fontFamily: "var(--font-libre-caslon)" }}
                className="italic text-brand"
              >
                your metro area.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-[16px] md:text-[17px] text-ink-soft leading-[1.65] self-end">
            Click any city for local pricing, neighborhoods served, and city-specific cleaning
            information. Or view the{" "}
            <Link
              href="/service-areas"
              className="text-brand-deep font-medium underline underline-offset-4 hover:text-brand"
            >
              full coverage map
            </Link>{" "}
            of many neighborhoods across the your metro area area.
          </p>
        </div>

        <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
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
