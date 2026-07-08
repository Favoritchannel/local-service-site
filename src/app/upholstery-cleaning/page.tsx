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
import { upholsteryServices } from "@/content/services";
import { upholsteryFaqs } from "@/content/faqs";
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
  title: "Upholstery Cleaning in Your City — Sofa, Furniture & Rug",
  description:
    "Sofa, sectional, small furniture, mattress, rug, leather and auto upholstery cleaning in Your City and the surrounding area. Hot-water extraction, fiber-matched method.",
  path: "/upholstery-cleaning",
  keywords: [
    "upholstery cleaning near you",
    "sofa cleaning near you",
    "small furniture cleaning near you",
    "mattress cleaning near you",
    "leather sofa cleaning near you",
    "auto upholstery cleaning near you",
    "area rug cleaning near you",
  ],
});

const galleryImages = [
  { src: "/images/placeholder.svg", alt: "Acme Local Services technician extracting a grey sectional with hot-water wand", caption: "Sofa Extraction" },
  { src: "/images/placeholder.svg", alt: "Deep cleaning a sectional in a local apartment", caption: "Sectional Deep Clean" },
  { src: "/images/placeholder.svg", alt: "Acme Local Services applying odorless stain remover to a queen mattress in a local home", caption: "Mattress Sanitization" },
  { src: "/images/placeholder.svg", alt: "Hot-water extraction wand running across a grey sectional in a living room", caption: "Hot-Water Extraction" },
  { src: "/images/placeholder.svg", alt: "Clean grey sofa after Acme Local Services restoration", caption: "Upholstery Restoration" },
  { src: "/images/placeholder.svg", alt: "Cleaned van seats after Acme Local Services mobile auto-upholstery service", caption: "Auto Upholstery" },
];

export default function UpholsteryCleaningPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          organizationSchema(),
          websiteSchema(),
          ...allServiceSchemas().filter((s) => /sofa|carpet|mattress|rug|leather|auto/.test(s["@id"])),
          faqPageSchema(upholsteryFaqs),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Upholstery Cleaning", url: `${business.url}/upholstery-cleaning` },
          ]),
        ]}
      />
      <Masthead />
      <main className="flex-1">
        <Hero
          eyebrow="Your City · Surrounding Area"
          title="Upholstery cleaning that actually pulls the gunk out."
          italicWord="actually"
          subtitle="Hot-water extraction for sofas, sectionals, mattresses, carpets, rugs, leather, and auto interiors. Fiber-matched method, 4–6 hour dry time. Most clients are surprised what comes out."
          primaryCta="Get a free quote"
          primaryHref="#cta"
          secondaryCta="(555) 123-4567"
          image="/images/placeholder.svg"
          imageAlt="Acme Local Services technician using professional hot-water extraction on a grey fabric sofa during an upholstery cleaning"
          trustBadges={["Hot-Water Extraction", "Fiber-Matched Method", "Pet-Stain Specialist"]}
        />
        <TrustStrip />
        <ServicesGrid
          eyebrow="Our services"
          title="Six fabric & furniture specialties."
          lead="Every fiber type has its own correct process. We identify what your piece is made of before cleaning — microfiber, linen, silk, wool, leather — and match the method to it."
          services={upholsteryServices}
          indexLabel="01"
        />
        <Pricing
          eyebrow="Transparent pricing"
          title="Per-piece pricing, no hourly surprises."
          services={upholsteryServices}
        />
        <Process />
        <WhyUs />
        <Gallery images={galleryImages} />
        <ReviewsCarousel filterService="upholstery" />
        <ServiceAreaSection />
        <FAQ items={upholsteryFaqs} />
        <CTA defaultService="upholstery" />
      </main>
      <Footer />
    </>
  );
}
