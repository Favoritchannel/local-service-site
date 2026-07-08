import { SectionLabel } from "@/components/SectionLabel";
import { QuoteForm } from "@/components/QuoteForm";
import { business } from "@/content/business";

interface CTAProps {
  defaultService?: "house" | "upholstery";
  eyebrow?: string;
  title?: string;
  body?: string;
}

export function CTA({
  defaultService = "house",
  eyebrow = "Get a quote",
  title = "Ready when you are.",
  body = "Tell us about your space and we'll send a fixed-price quote within an hour during business hours. No obligation, no surprises.",
}: CTAProps) {
  return (
    <section
      id="cta"
      data-section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden"
      style={{ background: "var(--brand-deep)" }}
    >
      {/* Decorative pink-lavender radial halo */}
      <div
        className="absolute -top-40 -right-32 w-[640px] h-[640px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(251,215,251,0.22) 0%, rgba(74,49,77,0) 70%)",
        }}
        aria-hidden
      />
      <div
        className="absolute -bottom-40 -left-32 w-[520px] h-[520px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(222,188,223,0.18) 0%, rgba(74,49,77,0) 70%)",
        }}
        aria-hidden
      />

      <div className="shell relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p
              className="text-eyebrow"
              style={{ color: "var(--brand-fixed)", letterSpacing: "0.18em" }}
            >
              <span className="text-brand-fixed-bright tnum">09</span>
              <span className="mx-3 opacity-50">·</span>
              {eyebrow}
            </p>
            <h2
              id="cta-title"
              className="text-display mt-7 text-[40px] md:text-[56px] lg:text-[68px] text-white leading-[1.05]"
            >
              {title}
            </h2>
            <p className="mt-7 text-[17px] md:text-[19px] text-white/70 leading-[1.65]">{body}</p>

            <div className="mt-10 space-y-4 text-[15px] text-white/80">
              <div className="flex items-baseline gap-3">
                <span className="text-[10px] uppercase tracking-[0.18em] text-brand-fixed/70 w-14">
                  Call
                </span>
                <a
                  href="tel:+15551234567"
                  className="tnum text-white text-[18px] font-medium hover:text-brand-fixed transition"
                >
                  (555) 123-4567
                </a>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-[10px] uppercase tracking-[0.18em] text-brand-fixed/70 w-14">
                  Email
                </span>
                <a
                  href={`mailto:${business.email}`}
                  className="text-white hover:text-brand-fixed transition"
                >
                  {business.email}
                </a>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-[10px] uppercase tracking-[0.18em] text-brand-fixed/70 w-14">
                  Hours
                </span>
                <span className="text-white/80">Mon–Sat, 8 AM – 5 PM</span>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-3">
              <a href="tel:+15551234567" className="btn btn-on-dark">
                Call now
              </a>
              <a
                href={`mailto:${business.email}`}
                className="btn btn-ghost"
                style={{ color: "rgba(255,255,255,0.8)" }}
              >
                Email instead →
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="rounded-xl bg-surface-container-lowest p-7 md:p-10"
              style={{ boxShadow: "var(--shadow-elevated)" }}
            >
              <SectionLabel index="09" label="Request a quote" />
              <h3
                className="text-display mt-4 mb-7 text-[26px] md:text-[30px] leading-[1.15]"
              >
                Tell us about your space.
              </h3>
              <QuoteForm defaultService={defaultService} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
