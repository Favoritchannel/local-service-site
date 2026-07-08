import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { business } from "@/content/business";
import { buildMetadata } from "@/lib/seo";
import { organizationSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Terms & Conditions template. Replace with your own policies (cancellation, pricing, booking, liability, and governing law) reviewed by a lawyer.",
  path: "/terms",
});

// TODO: set your effective date and replace every section below with your
// own Terms & Conditions. Have them reviewed by a lawyer before publishing.
const EFFECTIVE_DATE = "January 1, 2026";

interface Section {
  id: string;
  title: string;
  body: string;
}

const SECTIONS: Section[] = [
  {
    id: "services",
    title: "1. Services",
    body: "Describe the services you provide, how quotes are issued, and what is included or excluded from the base rate.",
  },
  {
    id: "cancellation",
    title: "2. Cancellation Policy",
    body: "State your cancellation and rescheduling window and any fees that apply.",
  },
  {
    id: "pricing-payment",
    title: "3. Pricing & Payment",
    body: "Explain how prices are set, accepted payment methods, deposits, and invoice due dates.",
  },
  {
    id: "liability",
    title: "4. Property Damage & Liability",
    body: "Describe how accidental damage is handled, reporting windows, and the limits of your liability.",
  },
  {
    id: "guarantee",
    title: "5. Satisfaction Guarantee",
    body: "State your re-service or refund guarantee and the window in which clients must report an issue.",
  },
  {
    id: "governing-law",
    title: "6. Governing Law & Acceptance",
    body: "Name the state whose laws govern the agreement and state that booking constitutes acceptance of these Terms.",
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Terms & Conditions", url: `${business.url}/terms` },
          ]),
        ]}
      />
      <Masthead variant="minimal" />
      <main className="flex-1">
        <article className="bg-bg">
          <div className="shell max-w-3xl mx-auto pt-12 md:pt-16 pb-20 md:pb-28">
            <header className="mb-10 pb-8 border-b border-border">
              <p className="text-eyebrow mb-4">Legal</p>
              <h1 className="text-display text-[36px] md:text-[48px] lg:text-[56px] leading-[1.04]">
                Terms &amp; Conditions
              </h1>
              <p className="mt-5 text-[14px] text-muted tnum">
                Effective {EFFECTIVE_DATE} · Governing law: {business.regionName}
              </p>
              <p className="mt-6 text-[15px] text-ink-soft leading-[1.65]">
                These Terms govern services provided by {business.legalName} to clients in{" "}
                {business.city} and the surrounding area. By booking a service, submitting a quote
                request, or having our team enter your property, you acknowledge and agree to these
                Terms.{" "}
                <strong>
                  This is placeholder text — replace it with your own Terms &amp; Conditions reviewed
                  by a lawyer.
                </strong>
              </p>
            </header>

            <div className="prose prose-content max-w-none space-y-10 text-[15.5px] leading-relaxed text-ink-soft">
              {SECTIONS.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mb-4">
                    {s.title}
                  </h2>
                  <p>{s.body}</p>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
