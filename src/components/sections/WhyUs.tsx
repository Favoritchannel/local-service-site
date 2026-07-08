import { SectionLabel } from "@/components/SectionLabel";
import { Users, Shield, Leaf, ThumbsUp } from "lucide-react";

const POINTS = [
  {
    icon: Users,
    title: "Same team, every visit",
    body: "Recurring clients get the same crew week after week. No revolving cast of strangers — your team learns your home.",
  },
  {
    icon: Shield,
    title: "Licensed, bonded, insured",
    body: "Fully licensed, bonded, and insured. Every team member is background-checked and vetted.",
  },
  {
    icon: Leaf,
    title: "Eco-friendly · One-time-use supplies",
    body: "Eco-safe products by default. New sponges, rags, and cloths every job — no cross-contamination between homes.",
  },
  {
    icon: ThumbsUp,
    title: "100% satisfaction guarantee",
    body: "If we missed something, we come back within 24 hours at no charge. consistently top-rated — we earn it on every visit.",
  },
];

export function WhyUs() {
  return (
    <section
      id="why-us"
      data-section
      aria-labelledby="why-title"
      className="bg-surface-container-low"
    >
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
          <div className="lg:col-span-6">
            <SectionLabel index="04" label="Why Acme Local Services" />
            <h2
              id="why-title"
              className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
            >
              We&apos;re not the cheapest.{" "}
              <span
                style={{ fontFamily: "var(--font-libre-caslon)" }}
                className="italic text-brand"
              >
                We&apos;re the most consistent.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-[17px] md:text-[18px] text-ink-soft leading-[1.65] self-end">
            Five years in business, consistent checklist, and a 5.0★ rating across great reviews.
            Our recurring clients stick with us because we get it right every visit.
          </p>
        </div>

        <ul className="grid md:grid-cols-2 gap-6 md:gap-8">
          {POINTS.map((p) => (
            <li
              key={p.title}
              className="relative bg-surface-container-lowest p-8 md:p-10 rounded-xl flex gap-6 border border-[rgba(74,49,77,0.05)]"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <div
                className="glass flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center text-brand"
                style={{ borderRadius: "9999px" }}
              >
                <p.icon size={22} strokeWidth={1.6} aria-hidden />
              </div>
              <div>
                <h3 className="text-display text-[22px] md:text-[24px] leading-tight">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] text-ink-soft leading-[1.65]">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
