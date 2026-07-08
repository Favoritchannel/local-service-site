import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { WhyUs } from "@/components/sections/WhyUs";
import { Gallery } from "@/components/sections/Gallery";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { houseServices } from "@/content/services";
import { houseFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";
import {
  localBusinessSchema,
  organizationSchema,
  websiteSchema,
  faqPageSchema,
  allServiceSchemas,
  breadcrumbSchema,
} from "@/lib/schema";
import { business } from "@/content/business";

export const metadata = buildMetadata({
  title: "House Cleaning Your City & Surrounding Area",
  description:
    "Flat-rate and hourly house cleaning across Your City and the surrounding area — recurring, deep, move-in/out, post-construction, Airbnb turnover. top-rated.",
  path: "/house-cleaning",
  keywords: [
    "house cleaning near you",
    "local cleaning",
    "deep cleaning near you",
    "move out cleaning near you",
    "local cleaning service",
    "Acme Local Services",
  ],
});

const galleryImages = [
  { src: "/images/placeholder.svg", alt: "Before and after — cooktop deep cleaning by Acme Local Services", caption: "Cooktop Deep Clean" },
  { src: "/images/placeholder.svg", alt: "Before and after — oven cleaning by Acme Local Services", caption: "Oven Restoration" },
  { src: "/images/placeholder.svg", alt: "Acme Local Services crew cleaning a local kitchen", caption: "On the job" },
  { src: "/images/placeholder.svg", alt: "Before/after cleaning result", caption: "Before · After" },
  { src: "/images/placeholder.svg", alt: "Before/after cleaning result", caption: "Before · After" },
  { src: "/images/placeholder.svg", alt: "Acme Local Services crew in white uniforms cleaning a kitchen", caption: "Crew in action" },
  { src: "/images/placeholder.svg", alt: "Before/after cleaning result", caption: "Before · After" },
  { src: "/images/placeholder.svg", alt: "Before/after cleaning result", caption: "Before · After" },
  { src: "/images/placeholder.svg", alt: "Before/after cleaning result", caption: "Before · After" },
];

export default function HouseCleaningPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          organizationSchema(),
          websiteSchema(),
          ...allServiceSchemas().filter((s) => s["@id"].includes("standard-cleaning") || s["@id"].includes("deep-cleaning") || s["@id"].includes("move-in-out") || s["@id"].includes("post-construction") || s["@id"].includes("airbnb-turnover") || s["@id"].includes("office-cleaning")),
          faqPageSchema(houseFaqs),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "House Cleaning", url: `${business.url}/house-cleaning` },
          ]),
        ]}
      />
      <Masthead />
      <main className="flex-1">
        <Hero
          eyebrow="Your City · Surrounding Area"
          title="Premium house cleaning, every visit."
          italicWord="cleaning"
          subtitle="Flat-rate recurring, deep, move-in/out and Airbnb cleaning, plus hourly post-construction and office cleaning ($60–$70/cleaner/hr). Same team every visit across Your City and the surrounding area. consistently top-rated."
          primaryCta="Get a free quote"
          primaryHref="#cta"
          secondaryCta="(555) 123-4567"
          image="/images/placeholder.svg"
          imageAlt="Sun-drenched coffered-ceiling kitchen — premium house cleaning in Your City and the surrounding area"
          trustBadges={["Licensed · Bonded · Insured", "Same Team Every Visit", "100% Satisfaction Guarantee"]}
        />
        <TrustStrip />
        <ServicesGrid
          eyebrow="Our services"
          title="Six ways we keep your home immaculate."
          lead="From weekly upkeep to once-a-year deep resets, every service follows the same consistent checklist process and ends with the same 100% satisfaction guarantee."
          services={houseServices}
          indexLabel="01"
        />
        <Pricing eyebrow="Transparent pricing" title="Fixed quotes. No hourly surprises." services={houseServices} />
        <Process />
        <WhyUs />
        <Gallery images={galleryImages} />
        <ReviewsCarousel filterService="house" />
        <ServiceAreaSection />
        <FAQ items={houseFaqs} />
        <CTA defaultService="house" />
      </main>
      <Footer />
    </>
  );
}
