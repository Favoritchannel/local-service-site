import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { business } from "@/content/business";
import { buildMetadata } from "@/lib/seo";
import { organizationSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How we collect, use, and protect your information. Placeholder policy — replace with your own reviewed by a lawyer.",
  path: "/privacy-policy",
});

// TODO: set your effective date and have this policy reviewed by a lawyer.
const EFFECTIVE_DATE = "January 1, 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Privacy Policy", url: `${business.url}/privacy-policy` },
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
                Privacy Policy
              </h1>
              <p className="mt-5 text-[14px] text-muted tnum">Effective {EFFECTIVE_DATE}</p>
            </header>

            <div className="prose prose-content max-w-none space-y-7 text-[15.5px] leading-relaxed text-ink-soft">
              <p>
                {business.legalName} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates{" "}
                {business.url} (the &ldquo;Site&rdquo;) and provides residential and commercial cleaning services
                across {business.city} and the surrounding area. This Privacy Policy explains what information we
                collect, why we collect it, and how you can control it. This policy is governed by applicable
                state and federal law.
              </p>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  1. Information we collect
                </h2>
                <p>When you contact us, request a quote, or book a cleaning, we collect:</p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>
                    <strong>Contact details:</strong> name, phone number, email address (optional).
                  </li>
                  <li>
                    <strong>Service details:</strong> property type, home size, service type, preferred date and time,
                    any notes you provide about your cleaning needs.
                  </li>
                  <li>
                    <strong>City / service area</strong> to determine if you are within our coverage zone.
                  </li>
                </ul>
                <p className="mt-4">
                  We do <strong>not</strong> collect payment card data through the Site. Payment is collected separately
                  by the technician after service is completed, through the payment methods we accept (Apple Pay,
                  Google Pay, Stripe, PayPal, Venmo, Zelle, check, or cash).
                </p>
                <p className="mt-4">
                  Like most websites, our hosting provider (Vercel) automatically logs technical information such as IP
                  address, browser type, timestamps, and the pages you visit. This data is used for security,
                  performance monitoring, and aggregate analytics only.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  2. How we use your information
                </h2>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>To respond to your quote request and provide pricing.</li>
                  <li>To schedule, confirm, and deliver the cleaning service you book.</li>
                  <li>To send service-related communication (appointment reminders, follow-ups, receipts).</li>
                  <li>To improve our service quality and operations.</li>
                  <li>To comply with legal obligations.</li>
                </ul>
                <p className="mt-4">
                  We do <strong>not</strong> sell, rent, or trade your personal information to third parties for
                  marketing purposes.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  3. Service providers we use
                </h2>
                <p>To operate the Site and respond to bookings, we use the following processors:</p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>
                    <strong>Vercel</strong> — website hosting and CDN delivery.
                  </li>
                  <li>
                    <strong>Resend</strong> — transactional email delivery (booking notifications, replies).
                  </li>
                  <li>
                    <strong>Telegram</strong> — internal team notifications when a quote request arrives.
                  </li>
                  <li>
                    <strong>OpenStreetMap / CARTO</strong> — base map tiles for the service-area map. These providers
                    may log standard tile-request metadata.
                  </li>
                </ul>
                <p className="mt-4">
                  Each processor handles your information only to the extent needed to provide its specific service and
                  under its own privacy commitments.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  4. Cookies and tracking
                </h2>
                <p>
                  Our Site uses minimal essential cookies required for site functionality and a small first-party cookie
                  to remember your selected service track (house vs upholstery) so you do not re-pick it on each visit.
                  We do not run third-party advertising trackers or cross-site profiling tools.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  5. Data retention
                </h2>
                <p>
                  Quote and booking information is retained for as long as needed to provide service plus a reasonable
                  business-records period (typically 24 months) for tax, accounting, and dispute purposes. We delete or
                  anonymize information once it is no longer required.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  6. Your rights
                </h2>
                <p>You have the right to:</p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>Request a copy of the personal information we hold about you.</li>
                  <li>Ask us to correct inaccurate information.</li>
                  <li>Ask us to delete your information, subject to legal retention requirements.</li>
                  <li>Opt out of any non-essential communication at any time.</li>
                </ul>
                <p className="mt-4">
                  To exercise any of these rights, email{" "}
                  <a href={`mailto:${business.email}`} className="text-brand-deep underline hover:text-brand">
                    {business.email}
                  </a>{" "}
                  and we will respond within 30 days. Residents of some states have additional rights under
                  applicable state privacy laws.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  7. Children&apos;s privacy
                </h2>
                <p>
                  The Site is not directed to children under 13 and we do not knowingly collect information from
                  children. If you believe a child has provided us information, please contact us so we can remove it.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  8. Security
                </h2>
                <p>
                  We use industry-standard safeguards (TLS encryption for data in transit, restricted access to our
                  systems, vendor agreements with our processors) to protect the information you share with us. No
                  online transmission is 100% secure, but we work to minimize risk.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  9. Changes to this policy
                </h2>
                <p>
                  We may update this Privacy Policy from time to time. Material changes will be posted on this page with
                  a new effective date. Continued use of the Site after a change means you accept the updated policy.
                </p>
              </section>

              <section>
                <h2 className="text-display text-[22px] md:text-[26px] text-accent-plum mt-10 mb-4">
                  10. Contact
                </h2>
                <p>For any privacy question or request, contact us at:</p>
                <address className="mt-4 not-italic">
                  <div>
                    <strong>{business.legalName}</strong>
                  </div>
                  <div>{business.address.street}</div>
                  <div>
                    {business.address.city}, {business.address.region} {business.address.postalCode}
                  </div>
                  <div className="mt-3">
                    Email:{" "}
                    <a href={`mailto:${business.email}`} className="text-brand-deep underline hover:text-brand">
                      {business.email}
                    </a>
                  </div>
                  <div>
                    Phone:{" "}
                    <a href={`tel:${business.phoneE164}`} className="text-brand-deep underline hover:text-brand tnum">
                      {business.phone}
                    </a>
                  </div>
                </address>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
