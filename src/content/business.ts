/**
 * Single source of truth for business data (NAP, hours, geo, social, owner).
 * Consumed by: schema.ts (JSON-LD), Footer, FAQ, llms.txt, metadata helpers,
 * the WebMCP tools block, and the booking API.
 *
 * TODO: replace every placeholder below with your real business details.
 * Everything the site renders about your company flows from this file.
 */

export const business = {
  legalName: "Acme Local Services LLC",
  brand: "Acme Local Services",
  tagline: "Your one-line value proposition goes here",

  phone: "(555) 123-4567",
  phoneE164: "+15551234567",
  // Optional text-only alternate number. Set to the same as phone if unused.
  textPhone: "(555) 123-4568",
  textPhoneE164: "+15551234568",
  email: "hello@example.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",

  // TODO: registered service address.
  address: {
    street: "123 Main St",
    city: "Your City",
    region: "ST",
    regionName: "Your State",
    postalCode: "00000",
    country: "US",
  },

  // Marketing-facing primary city.
  city: "Your City",
  region: "ST",
  regionName: "Your State",
  country: "US",

  foundingYear: 2020,
  // Display value for visible "X years in business" copy.
  displayYears: 5,
  teamSize: 6,
  hiresCount: 50,
  serviceType: "Local Service Business",
  priceRange: "$$",
  currency: "USD",
  // Optional card-processing surcharge percentage (0 to disable).
  creditCardFeePercent: 0,

  // GeoCircle center + coverage radius used for schema serviceArea and the map.
  // TODO: set to your real coordinates (these point at a neutral US center).
  geo: { lat: 39.8283, lng: -98.5795, radiusMiles: 30 },

  // TODO: list the cities/areas you serve.
  areasServed: [
    "Your City",
    "Springfield",
    "Riverside",
    "Fairview",
    "Franklin",
  ] as const,

  // Business hours. Each entry is a group of days sharing the same window.
  hours: [
    {
      day: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const,
      open: "08:00",
      close: "17:00",
    },
  ],

  insurance: {
    licensed: true,
    bonded: true,
    insured: true,
    standards: "Industry standards",
    backgroundChecked: true,
  },

  owner: {
    name: "Jane Doe",
    role: "Owner & Operator",
  },

  // TODO: set your real profile URLs, or remove the ones you do not use.
  social: {
    instagram: "https://www.instagram.com/example",
    facebook: "https://www.facebook.com/example",
    linkedin: "https://www.linkedin.com/company/example",
    thumbtack: "",
    youtube: "",
    google: "",
    googleBusinessProfile: "",
    trustindex: "",
  },

  trust: {
    bonded: true,
    insured: true,
    licensed: true,
    eco: true,
    sameTeam: true,
    satisfactionGuarantee: true,
    backgroundChecked: true,
    oneTimeUseSupplies: true,
    issaStandards: false,
  },

  paymentMethods: [
    "Cash",
    "Credit Card",
    "Apple Pay",
    "Google Pay",
    "PayPal",
    "Check",
  ] as const,

  // Aggregate rating displayed on the site. TODO: set to your real numbers.
  ratings: {
    aggregate: 5.0,
    total: 0,
    sources: {
      google: 0,
      other: 0,
    },
  },
} as const;

export type Business = typeof business;

/**
 * Years displayed to the public. Returns owner-confirmed `displayYears`.
 * The actual `foundingYear` is preserved for schema.org `foundingDate`.
 */
export function yearsInBusiness(_asOf = new Date()): number {
  return business.displayYears;
}
