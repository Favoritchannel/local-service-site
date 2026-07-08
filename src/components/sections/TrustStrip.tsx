import { Shield, Award, Leaf, Users, Sparkles } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Shield, label: "Licensed · Bonded · Insured" },
  { icon: Award, label: "Trusted Process" },
  { icon: Users, label: "Background-checked Crew" },
  { icon: Leaf, label: "Eco-Friendly Products" },
  { icon: Sparkles, label: "One-Time-Use Supplies" },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Trust signals"
      className="relative border-y border-[rgba(74,49,77,0.08)] bg-surface/60 backdrop-blur-sm"
    >
      <div className="shell py-8 md:py-10">
        <ul className="flex flex-wrap items-center justify-center gap-x-10 md:gap-x-12 gap-y-4 text-[11px] text-ink-soft font-semibold uppercase tracking-[0.16em]">
          {TRUST_ITEMS.map((item, idx) => (
            <li key={item.label} className="inline-flex items-center gap-2.5">
              <item.icon
                size={16}
                strokeWidth={1.6}
                className="text-brand"
                aria-hidden
              />
              <span>{item.label}</span>
              {idx < TRUST_ITEMS.length - 1 && (
                <span
                  className="hidden md:inline-block ml-7 -mr-3 w-px h-5"
                  style={{ background: "rgba(74,49,77,0.12)" }}
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
