import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { type ServiceItem, formatPrice } from "@/content/services";

interface ServicesGridProps {
  eyebrow: string;
  title: string;
  lead: string;
  services: ServiceItem[];
  indexLabel?: string;
}

export function ServicesGrid({ eyebrow, title, lead, services, indexLabel = "01" }: ServicesGridProps) {
  return (
    <section
      id="services"
      data-section
      aria-labelledby="services-title"
      className="bg-surface-container-lowest"
    >
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
          <div className="lg:col-span-6">
            <SectionLabel index={indexLabel} label={eyebrow} />
            <h2
              id="services-title"
              className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[64px]"
            >
              {title}
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-[17px] md:text-[18px] text-ink-soft leading-[1.65] self-end">
            {lead}
          </p>
        </div>

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, i) => (
            <li key={s.key} className="group">
              <Link
                href={`/services/${s.slug}`}
                className="block relative overflow-hidden rounded-xl bg-surface-container-low transition-shadow duration-500 hover:shadow-[var(--shadow-elevated)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={s.photo}
                    alt={s.name}
                    fill
                    sizes="(min-width:1024px) 32vw, (min-width:768px) 48vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(30,27,24,0.78) 0%, rgba(30,27,24,0.18) 45%, rgba(30,27,24,0) 70%)",
                    }}
                    aria-hidden
                  />
                  <span
                    className="absolute top-5 left-5 px-3 py-1.5 rounded-full text-eyebrow"
                    style={{
                      background: "var(--brand-fixed)",
                      color: "var(--brand-deep)",
                      letterSpacing: "0.14em",
                      fontSize: "10px",
                    }}
                  >
                    0{i + 1} · {s.category === "upholstery" ? "Specialty" : "Core"}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                    <h3
                      className="text-display text-white text-[26px] md:text-[28px] leading-[1.1] mb-2"
                      style={{ letterSpacing: "-0.005em" }}
                    >
                      {s.name}
                    </h3>
                    <p className="text-white/85 text-[14px] leading-[1.55] line-clamp-2 md:line-clamp-3">
                      {s.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 md:px-7 py-5 flex items-baseline justify-between text-[13px] border-t border-[rgba(74,49,77,0.06)]">
                  <span className="tnum font-semibold text-brand-deep text-[15px]">
                    {formatPrice(s)}
                  </span>
                  <span className="text-muted tnum">
                    {s.durationHours.min}–{s.durationHours.max} hrs
                  </span>
                  <span className="inline-flex items-center gap-1 text-brand font-semibold text-[11px] uppercase tracking-[0.14em]">
                    Details
                    <ArrowUpRight
                      size={13}
                      strokeWidth={2}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
