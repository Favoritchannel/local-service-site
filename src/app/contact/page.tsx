import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { localBusinessSchema, organizationSchema, breadcrumbSchema } from "@/lib/schema";
import { business } from "@/content/business";

export const metadata = buildMetadata({
  title: "Contact — House & Upholstery Cleaning in Your City",
  description:
    "Request a free quote for house or upholstery cleaning in Your City and the surrounding area. Call (555) 123-4567 or send a message — we respond within an hour.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Contact", url: `${business.url}/contact` },
          ]),
        ]}
      />
      <Masthead />
      <main className="flex-1">
        <section className="relative -mt-[80px] pt-32 md:pt-36 pb-20 md:pb-24 bg-surface-container-low">
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5">
                <span
                  className="glass inline-block px-4 py-1.5 text-eyebrow mb-7"
                  style={{ borderRadius: "999px", fontSize: "10px" }}
                >
                  Contact
                </span>
                <h1 className="text-display text-[40px] md:text-[56px] lg:text-[68px] leading-[1.04]">
                  Tell us about{" "}
                  <span
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="italic text-brand"
                  >
                    your space.
                  </span>
                </h1>
                <p className="mt-7 text-[17px] md:text-[19px] text-ink-soft leading-[1.6] max-w-md">
                  Fixed-price quote within an hour during business hours. No obligation, no
                  high-pressure sales.
                </p>

                <ul className="mt-12 space-y-6 text-[14.5px]">
                  <li className="flex items-start gap-4">
                    <Phone size={18} strokeWidth={1.7} className="text-brand mt-1" aria-hidden />
                    <div>
                      <div className="text-muted text-[10px] uppercase tracking-[0.18em] font-semibold">
                        Phone
                      </div>
                      <a
                        href={`tel:${business.phoneE164}`}
                        className="tnum text-[20px] font-semibold hover:text-brand mt-0.5 inline-block"
                      >
                        {business.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Mail size={18} strokeWidth={1.7} className="text-brand mt-1" aria-hidden />
                    <div>
                      <div className="text-muted text-[10px] uppercase tracking-[0.18em] font-semibold">
                        Email
                      </div>
                      <a
                        href={`mailto:${business.email}`}
                        className="hover:text-brand font-medium mt-0.5 inline-block"
                      >
                        {business.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <MapPin size={18} strokeWidth={1.7} className="text-brand mt-1" aria-hidden />
                    <div>
                      <div className="text-muted text-[10px] uppercase tracking-[0.18em] font-semibold">
                        Address
                      </div>
                      <div className="font-medium mt-0.5">
                        {business.address.street}
                        <br />
                        {business.address.city}, {business.address.region}{" "}
                        {business.address.postalCode}
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Clock size={18} strokeWidth={1.7} className="text-brand mt-1" aria-hidden />
                    <div>
                      <div className="text-muted text-[10px] uppercase tracking-[0.18em] font-semibold">
                        Hours
                      </div>
                      <div className="font-medium mt-0.5">Mon–Sat · 8 AM – 5 PM</div>
                      <div className="text-muted">Sunday closed</div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <div
                  className="rounded-xl bg-surface-container-lowest p-8 md:p-10"
                  style={{ boxShadow: "var(--shadow-elevated)" }}
                >
                  <p className="text-eyebrow mb-3">Request a quote</p>
                  <h2
                    className="text-display text-[26px] md:text-[30px] leading-[1.15] mb-7"
                  >
                    A few details and we&apos;re ready.
                  </h2>
                  <QuoteForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
