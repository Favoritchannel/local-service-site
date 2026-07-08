/**
 * JSON-LD builders. Every block returns a plain object. Inject via:
 *   <script type="application/ld+json" dangerouslySetInnerHTML={...} />
 *
 * All values flow from src/content/business.ts, services.ts, and locations.ts.
 */

import { business } from "@/content/business";
import { services, type ServiceItem } from "@/content/services";
import { locations, type Location } from "@/content/locations";

const dayMap: Record<string, string> = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
};

function openingHours() {
  return business.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.day.map((d) => dayMap[d]),
    opens: h.open,
    closes: h.close,
  }));
}

/**
 * LocalBusiness schema. Per Google guidance, we do NOT include aggregateRating
 * or Review here — first-party reviews about our own business are not eligible
 * for review-snippet eligibility and adding self-serving Review markup risks
 * a manual action. Reviews remain visible on the page; only the structured-data
 * marker has been removed.
 *
 * Genuine third-party platform reviews (Google, Thumbtack) are surfaced via
 * `sameAs` so search engines can resolve us to those verified entities and
 * pull aggregate ratings from there.
 */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HouseCleaningService",
    "@id": `${business.url}#business`,
    name: business.legalName,
    alternateName: [business.brand],
    description:
      `Licensed, bonded, and insured local services serving ${business.city} and the surrounding area. Same-team consistency, eco-friendly products, background-checked crew.`,
    url: business.url,
    telephone: business.phone,
    email: business.email,
    priceRange: business.priceRange,
    image: `${business.url}/og-default.png`,
    logo: `${business.url}/images/logo/logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: business.geo.lat,
        longitude: business.geo.lng,
      },
      geoRadius: business.geo.radiusMiles * 1609.34, // miles → meters
    },
    areaServed: business.areasServed.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: openingHours(),
    sameAs: [
      business.social.instagram,
      business.social.facebook,
      business.social.linkedin,
      business.social.youtube,
      business.social.thumbtack,
      business.social.google,
      business.social.trustindex,
    ],
    knowsLanguage: ["en"],
    foundingDate: `${business.foundingYear}`,
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: business.teamSize,
    },
    paymentAccepted: business.paymentMethods.join(", "),
    currenciesAccepted: business.currency,
    slogan: business.tagline,
    founder: {
      "@type": "Person",
      name: business.owner.name,
      jobTitle: business.owner.role,
    },
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "license", name: "Business License" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "certificate", name: "Bonded & Insured" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "certificate", name: "Background-checked operator" },
    ],
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${business.url}#organization`,
    name: business.brand,
    legalName: business.legalName,
    alternateName: [business.legalName],
    url: business.url,
    logo: `${business.url}/images/logo/logo.svg`,
    image: `${business.url}/og-default.png`,
    slogan: business.tagline,
    foundingDate: `${business.foundingYear}`,
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: business.teamSize,
    },
    founder: {
      "@type": "Person",
      name: business.owner.name,
      jobTitle: business.owner.role,
    },
    sameAs: [
      business.social.instagram,
      business.social.facebook,
      business.social.linkedin,
      business.social.youtube,
      business.social.thumbtack,
      business.social.google,
      business.social.trustindex,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phone,
      email: business.email,
      contactType: "customer service",
      areaServed: `${business.country}-${business.region}`,
      availableLanguage: ["English"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    knowsAbout: [
      "House cleaning",
      "Deep cleaning",
      "Move-in/move-out cleaning",
      "Post-construction cleaning",
      "Airbnb turnover",
      "Office cleaning",
      "Upholstery cleaning",
      "Carpet cleaning",
      "Mattress cleaning",
      "Leather furniture care",
      "Rug cleaning",
      "Auto upholstery cleaning",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${business.url}#website`,
    url: business.url,
    name: business.brand,
    alternateName: [business.legalName],
    publisher: { "@id": `${business.url}#organization` },
    inLanguage: ["en"],
    potentialAction: {
      "@type": "SearchAction",
      target: `${business.url}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

/** Per-service citable outcome — what the customer concretely gets. */
const SERVICE_OUTPUT: Partial<Record<ServiceItem["key"], string>> = {
  "standard-cleaning": "Consistently maintained home with kitchens, bathrooms, floors and dusted surfaces — recurring weekly or bi-weekly, same team every visit.",
  "deep-cleaning": "Top-to-bottom reset including ceiling fans, vents, baseboards, appliances (oven/fridge/microwave), bathroom sanitization and first bed linen change.",
  "move-in-out": "Empty unit cleaned to landlord-inspection standard: all cabinet interiors, appliance interiors, window sills, closets, baseboards, light switches.",
  "post-construction": "Construction-dust-free interior using HEPA vacuum and multi-pass approach across vents, baseboards, window tracks and cabinet interiors.",
  "airbnb-turnover": "Guest-ready listing in 2–4 hours: fresh linens, restocked toiletries, hospitality-grade staging and a final photo report before check-in.",
  "office-cleaning": "Reset commercial space — workstations, conference rooms, kitchenettes, restrooms and floors — typically performed evening/weekend so staff arrive to a clean office.",
  "sofa-cleaning": "Professionally cleaned fabric sofa with pre-treatment, hot-water extraction and groomed fibers; 4–6 hour dry time.",
  "small-furniture-cleaning": "Chair, armchair, ottoman or accent piece extracted with fiber-matched method; under-an-hour service, 4–6 hour dry time.",
  "mattress-cleaning": "HEPA-vacuumed, enzymatically pre-treated and UV-C sanitized mattress; same-night sleepable.",
  "rug-cleaning": "Fiber-matched per-piece cleaning for wool, silk, antique Persian or synthetic; in-home or off-site pickup + return.",
  "leather-cleaning": "Cleaned and conditioned leather sofa with restored moisture, crack prevention treatment and optional protective finish.",
  "auto-upholstery": "Vehicle interior cleaned mobile at home/office: fabric seats, carpets, headliners and trunk liners; sedans 2 hr, SUVs 3 hr.",
};

export function serviceSchema(s: ServiceItem) {
  const priceUnit =
    s.unit === "visit" ? "per visit" : s.unit === "hour" ? "per hour" : s.unit === "piece" ? "per piece" : "per square foot";
  const output = SERVICE_OUTPUT[s.key];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${business.url}/services/${s.slug}#service`,
    serviceType: s.name,
    name: s.name,
    description: s.longDescription,
    provider: { "@id": `${business.url}#business` },
    areaServed: business.areasServed.map((n) => ({ "@type": "City", name: n })),
    ...(output ? { serviceOutput: output } : {}),
    offers: {
      "@type": "Offer",
      priceCurrency: business.currency,
      price: s.fromPrice,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: s.fromPrice,
        priceCurrency: business.currency,
        unitText: priceUnit,
      },
      availability: "https://schema.org/InStock",
      url: `${business.url}/services/${s.slug}`,
    },
  };
}

export function allServiceSchemas() {
  return services.map(serviceSchema);
}

export interface FaqEntry {
  q: string;
  a: string;
}

export function faqPageSchema(items: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function breadcrumbSchema(trail: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: t.url,
    })),
  };
}

export interface BlogPostingInput {
  url: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  keywords?: string[];
  author?: string;
}

export function blogPostingSchema(input: BlogPostingInput) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": input.url },
    headline: input.title,
    description: input.description,
    image: input.image ?? `${business.url}/og-default.png`,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    keywords: input.keywords?.join(", "),
    inLanguage: "en",
    author: {
      "@type": "Organization",
      name: input.author ?? business.brand,
      url: business.url,
    },
    publisher: { "@id": `${business.url}#organization` },
    isPartOf: { "@id": `${business.url}#website` },
  };
}

export function placeSchema(loc: Location) {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    name: `${loc.city}, ${loc.state}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: loc.city,
      addressRegion: loc.state,
      postalCode: loc.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: loc.geo.lat,
      longitude: loc.geo.lng,
    },
  };
}

export function locationBusinessSchema(loc: Location) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${business.url}/locations/${loc.slug}#service-area`,
    name: `Cleaning services in ${loc.city}, ${loc.state}`,
    serviceType: ["House cleaning", "Upholstery cleaning"],
    provider: { "@id": `${business.url}#business` },
    areaServed: {
      "@type": "City",
      name: loc.city,
    },
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: business.phone,
        contactType: "customer service",
      },
    },
    url: `${business.url}/locations/${loc.slug}`,
  };
}

export const allLocationSchemas = () => locations.map(placeSchema);
