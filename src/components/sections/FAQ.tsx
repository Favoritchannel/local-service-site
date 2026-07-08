"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import type { FaqEntry } from "@/lib/schema";

interface FAQProps {
  items: FaqEntry[];
  eyebrow?: string;
  title?: string;
}

export function FAQ({ items, eyebrow = "FAQ", title = "Common questions, answered." }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-section
      aria-labelledby="faq-title"
      className="bg-surface-container-low"
    >
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
          <div className="lg:col-span-6">
            <SectionLabel index="08" label={eyebrow} />
            <h2
              id="faq-title"
              className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
            >
              {title}
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-[16px] text-ink-soft leading-[1.65] self-end">
            Real questions from real bookings. If yours isn&apos;t here, call us at{" "}
            <a
              href="tel:+15551234567"
              className="text-brand-deep font-medium underline underline-offset-4 hover:text-brand"
            >
              (555) 123-4567
            </a>{" "}
            — we answer within an hour.
          </p>
        </div>

        <ul className="max-w-3xl border-t border-[rgba(74,49,77,0.1)]">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="border-b border-[rgba(74,49,77,0.1)]">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full text-left flex items-start justify-between gap-6 py-7 md:py-8 group"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                >
                  <span
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className={`text-[20px] md:text-[24px] leading-[1.25] pr-4 transition-colors ${
                      isOpen ? "text-brand-deep" : "text-ink group-hover:text-brand-deep"
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`flex-shrink-0 mt-1.5 text-brand transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    aria-hidden
                  >
                    <ChevronDown size={22} strokeWidth={1.5} />
                  </span>
                </button>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] pb-8" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-[16px] md:text-[17px] text-ink-soft leading-[1.7] max-w-2xl">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
