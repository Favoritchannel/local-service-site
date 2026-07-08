import { SectionLabel } from "@/components/SectionLabel";

const STEPS = [
  {
    n: "01",
    title: "Request a quote",
    body: "Call (555) 123-4567 or fill out the form. We respond within an hour during business hours with a fixed-price quote — no surprises.",
  },
  {
    n: "02",
    title: "Confirm your visit",
    body: "Pick a date and time that works. Same team every visit for recurring clients. We bring all supplies — one-time-use sponges, rags, and cloths every job.",
  },
  {
    n: "03",
    title: "We clean — you live your life",
    body: "Background-checked crew arrives on time in uniform. consistent checklist process. You can stay home or hand over a key — we treat your space like our own.",
  },
  {
    n: "04",
    title: "100% satisfaction guarantee",
    body: "If anything was missed, call within 24 hours and we'll come back at no charge. Our 5.0★ rating across great reviews is the standard we hold ourselves to.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      data-section
      aria-labelledby="process-title"
      className="bg-surface-container-lowest"
    >
      <div className="shell">
        <div className="max-w-2xl mb-16 md:mb-24">
          <SectionLabel index="03" label="How it works" />
          <h2
            id="process-title"
            className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
          >
            Four simple steps from{" "}
            <span
              style={{ fontFamily: "var(--font-libre-caslon)" }}
              className="italic text-brand"
            >
              call
            </span>{" "}
            to clean home.
          </h2>
        </div>

        <ol className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 lg:gap-x-12">
          {/* Connecting line on lg+ */}
          <div
            className="hidden lg:block absolute top-[44px] left-[7%] right-[7%] h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, var(--brand-fixed), var(--brand-soft) 50%, var(--brand-fixed))",
            }}
            aria-hidden
          />
          {STEPS.map((s, i) => (
            <li key={s.n} className="relative flex flex-col">
              <div
                className="relative w-[88px] h-[88px] rounded-full mb-7 flex items-center justify-center bg-surface-container-low border border-[rgba(74,49,77,0.08)]"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <span
                  style={{ fontFamily: "var(--font-libre-caslon)" }}
                  className="text-[36px] text-brand leading-none italic tnum"
                >
                  {s.n}
                </span>
              </div>
              <h3
                className="text-display text-[22px] md:text-[24px] leading-[1.2] mb-3"
              >
                {s.title}
              </h3>
              <p className="text-[15px] text-ink-soft leading-[1.65]">{s.body}</p>
              {i < STEPS.length - 1 && (
                <span
                  className="md:hidden absolute left-[44px] -bottom-5 w-px h-5"
                  style={{ background: "var(--brand-fixed)" }}
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
