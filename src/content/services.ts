/**
 * Service catalog. This template ships with a cleaning-business example
 * (6 "house" + 6 "upholstery" services) to demonstrate the two-category
 * split, programmatic /services/[slug] pages, and pricing models.
 *
 * TODO: replace these with your own services. Keep the shape; the JSON-LD,
 * pricing display, and service pages all read from this array.
 */

export type ServiceCategory = "house" | "upholstery";

export type ServiceKey =
  // House
  | "standard-cleaning"
  | "deep-cleaning"
  | "move-in-out"
  | "post-construction"
  | "airbnb-turnover"
  | "office-cleaning"
  // Upholstery
  | "sofa-cleaning"
  | "small-furniture-cleaning"
  | "mattress-cleaning"
  | "rug-cleaning"
  | "leather-cleaning"
  | "auto-upholstery";

/**
 * Pricing model:
 *  - "flat"   = fixed per-visit / per-piece quote, confirmed in writing
 *  - "hourly" = charged per hour (often per worker — see perCleaner)
 *  - "custom" = scoped per booking
 */
export type PricingModel = "flat" | "hourly" | "custom";

/**
 * Add-ons policy:
 *  - "list"          = standard add-ons list with per-item prices
 *  - "all-included"  = hourly rate covers all tasks within scope
 *  - "custom"        = per-booking conversation with client
 */
export type AddOnsModel = "list" | "all-included" | "custom";

export interface ServiceItem {
  key: ServiceKey;
  slug: string;
  category: ServiceCategory;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  icon: string;
  photo: string;
  fromPrice: number;
  unit: "visit" | "hour" | "piece" | "sqft";
  durationHours: { min: number; max: number };
  isRecurring: boolean;
  pricingModel: PricingModel;
  perCleaner?: boolean;
  addOnsModel: AddOnsModel;
  searchTerms: string[];
  idealFor: string[];
  whenToBook: string[];
  bulletPoints: string[];
  addOns?: string[];
}

export const services: ServiceItem[] = [
  // ── HOUSE CLEANING ────────────────────────────────────────────
  {
    key: "standard-cleaning",
    slug: "standard-cleaning",
    category: "house",
    name: "Standard House Cleaning",
    shortName: "Standard Cleaning",
    description: "Weekly or bi-weekly upkeep that keeps your home consistently fresh — kitchens, bathrooms, floors, dusting, and the details that matter.",
    longDescription:
      "Recurring standard cleaning is the backbone of a healthy home. Our team visits weekly or bi-weekly with all supplies and follows a consistent checklist across every surface — kitchens, bathrooms, living spaces, and floors. Same team each visit, vetted and background-checked. Most homes between 1,500–2,500 sq ft are completed in 3–4 hours.",
    icon: "Sparkles",
    photo: "/images/placeholder.svg",
    fromPrice: 150,
    unit: "visit",
    durationHours: { min: 2, max: 4 },
    isRecurring: true,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["house cleaning", "maid service", "recurring cleaning", "weekly cleaning", "bi-weekly cleaning"],
    idealFor: ["busy families", "professionals", "recurring upkeep", "pet-owning households"],
    whenToBook: ["weekly or bi-weekly upkeep", "after an initial deep clean", "when you want the same team every visit"],
    bulletPoints: [
      "Kitchens: counters, stovetop, microwave exterior, sink",
      "Bathrooms: shower, toilet, sink, mirrors",
      "Dusting: surfaces, fixtures, electronics",
      "Floors: vacuum + mop all hard surfaces",
      "Trash & general tidy",
    ],
  },
  {
    key: "deep-cleaning",
    slug: "deep-cleaning",
    category: "house",
    name: "Deep Cleaning",
    shortName: "Deep Cleaning",
    description: "Top-to-bottom reset: ceiling fans, vents, baseboards, oven, fridge, vent hoods — every detail your standard cleaning skips.",
    longDescription:
      "Deep cleaning is what you book when your home needs a real reset — after months without a cleaning, before guests, or after a season change. We dust from the top down (ceiling fans, vents, blinds, light fixtures, baseboards), wipe every door handle and light switch, deep-scrub kitchens (including microwave, fridge, oven, stovetop, vent hood), and sanitize every bathroom surface. First bed linen change is included at no extra cost.",
    icon: "Wind",
    photo: "/images/placeholder.svg",
    fromPrice: 250,
    unit: "visit",
    durationHours: { min: 4, max: 8 },
    isRecurring: false,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["deep cleaning", "spring cleaning", "one-time house cleaning", "detail cleaning"],
    idealFor: ["seasonal resets", "homes not professionally cleaned in months", "pre-guest preparation"],
    whenToBook: ["before guests arrive", "after a long gap between cleanings", "before starting recurring service"],
    bulletPoints: [
      "Dust from top to bottom (ceiling fans, vents, blinds, fixtures)",
      "Wipe door handles and light switches",
      "Clean glass fixtures",
      "Baseboards scrubbed thoroughly",
      "Kitchen appliances inside-out (microwave, fridge, oven, stovetop, vent hood)",
      "Bathroom shower, bathtub, toilet, sinks sanitized",
      "First bedroom linen change included",
    ],
  },
  {
    key: "move-in-out",
    slug: "move-in-out",
    category: "house",
    name: "Move-In / Move-Out Cleaning",
    shortName: "Move-In/Out",
    description: "Get your deposit back, or settle into a truly clean home. Window sills, baseboards, doors, light switches — with add-ons for cabinet interiors, appliances, and window glass.",
    longDescription:
      "Move-in/move-out cleaning is a thorough top-to-bottom cleaning of an empty (or near-empty) home. The flat rate includes deep cleaning of every surface (excluding walls), window sills and tracks, doors and baseboards, cabinet exteriors and handles, and light switch / outlet plates. Cabinet interiors, inside-appliance cleaning (oven, fridge, dishwasher), interior window glass, and wall washing are available as paid add-ons — discussed at quote stage. Landlords and property managers book us for unit turnovers because we know what's checked: the small details that determine deposit returns.",
    icon: "PackageCheck",
    photo: "/images/placeholder.svg",
    fromPrice: 350,
    unit: "visit",
    durationHours: { min: 5, max: 8 },
    isRecurring: false,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["move out cleaning", "move in cleaning", "end of tenancy cleaning", "apartment turnover cleaning"],
    idealFor: ["renters", "home sellers", "landlords", "property managers"],
    whenToBook: ["before move-in", "after move-out", "before a landlord inspection or listing photos"],
    bulletPoints: [
      "Window sills and tracks",
      "Doors, baseboards, and trim",
      "Deep cleaning of all surfaces (excluding walls)",
      "Cabinet exteriors and handles",
      "Light switch plates and outlet covers",
      "Floors: vacuum + mop, edges and corners",
    ],
    addOns: [
      "Cabinet interiors and drawer interiors",
      "Inside oven, fridge, and dishwasher",
      "Interior window glass cleaning",
      "Wall washing",
      "Carpet steam cleaning (referral)",
    ],
  },
  {
    key: "post-construction",
    slug: "post-construction",
    category: "house",
    name: "Post-Construction Cleaning",
    shortName: "Post-Construction",
    description: "Construction dust gets everywhere. Hourly rate — every task included in the rate, no extras list.",
    longDescription:
      "After a renovation or new build, construction dust settles into every crevice — HVAC vents, baseboards, window tracks, even inside cabinet hinges. Our post-construction crew uses HEPA vacuums, microfiber traps, and a multi-pass approach (rough → final) to remove drywall dust, sawdust, and paint speckle. Charged hourly per worker — every task within scope is included in the hourly rate. Common after kitchen remodels, additions, and full home renovations.",
    icon: "HardHat",
    photo: "/images/placeholder.svg",
    fromPrice: 60,
    unit: "hour",
    durationHours: { min: 6, max: 10 },
    isRecurring: false,
    pricingModel: "hourly",
    perCleaner: true,
    addOnsModel: "all-included",
    searchTerms: ["post construction cleaning", "post renovation cleaning", "remodel cleaning"],
    idealFor: ["homeowners after remodels", "contractors", "design-build firms"],
    whenToBook: ["after renovation dust settles", "before final walkthrough", "before moving furniture back in"],
    bulletPoints: [
      "HEPA vacuum of all surfaces & vents",
      "Window tracks and frames",
      "Drywall dust removal from interior cabinets",
      "Light fixtures and ceiling fans",
      "Paint speckle removal from floors and trim",
      "Final wipe of all surfaces",
    ],
  },
  {
    key: "airbnb-turnover",
    slug: "airbnb-turnover",
    category: "house",
    name: "Short-Term Rental Turnover",
    shortName: "Rental Turnover",
    description: "Fast, reliable turnover cleaning between guests. We treat your listing like our reputation depends on it — because yours does.",
    longDescription:
      "Vacation rental hosts trust us for same-day turnovers. We follow a checklist tied to superhost standards: fresh linens (you provide or we coordinate), restocked toiletries, hospitality-grade staging, and a final photo report so you know it's ready before check-in. Add-ons are scoped per booking. Flexible scheduling — most turnovers booked the night before for late-morning completion.",
    icon: "BedDouble",
    photo: "/images/placeholder.svg",
    fromPrice: 150,
    unit: "visit",
    durationHours: { min: 2, max: 4 },
    isRecurring: true,
    pricingModel: "flat",
    addOnsModel: "custom",
    searchTerms: ["airbnb cleaning", "vacation rental cleaning", "turnover cleaning", "short term rental cleaning"],
    idealFor: ["short-term rental hosts", "vacation rental operators", "property managers"],
    whenToBook: ["between guest stays", "before photo shoots", "when you need same-day turnovers"],
    bulletPoints: [
      "Fresh linen + towel changeover",
      "Toiletry restocking",
      "Hospitality-grade staging",
      "Photo report on completion",
      "Same-day turnover availability",
      "Damage/missing-item flagging",
    ],
  },
  {
    key: "office-cleaning",
    slug: "office-cleaning",
    category: "house",
    name: "Office & Commercial Cleaning",
    shortName: "Office Cleaning",
    description: "Reliable nightly or weekly cleaning for small offices, clinics, and retail. Hourly rate, everything included.",
    longDescription:
      "Small-to-mid commercial cleaning on a recurring schedule — typically evenings or weekends so your team walks into a fresh space each morning. We handle workstations, conference rooms, kitchenettes, restrooms, and common areas. Charged hourly per worker — every task within scope is included in the hourly rate, no separate add-ons list. Fully insured, certificates of insurance available on request.",
    icon: "Building2",
    photo: "/images/placeholder.svg",
    fromPrice: 70,
    unit: "hour",
    durationHours: { min: 2, max: 5 },
    isRecurring: true,
    pricingModel: "hourly",
    perCleaner: true,
    addOnsModel: "all-included",
    searchTerms: ["office cleaning", "commercial cleaning", "janitorial service"],
    idealFor: ["small offices", "clinics", "retail spaces", "professional suites"],
    whenToBook: ["for recurring evening service", "before inspections", "when staff should arrive to a reset workspace"],
    bulletPoints: [
      "Workstation surface wipe-down",
      "Conference room reset",
      "Kitchenette + breakroom cleaning",
      "Restroom sanitization",
      "Trash + recycling rotation",
      "Floor care (vacuum + mop)",
    ],
  },
  // ── UPHOLSTERY ────────────────────────────────────────────────
  {
    key: "sofa-cleaning",
    slug: "sofa-cleaning",
    category: "upholstery",
    name: "Sofa & Couch Cleaning",
    shortName: "Sofa Cleaning",
    description: "Hot-water extraction for fabric sofas, loveseats, and sectionals. We pull out grime your weekly vacuum can't touch.",
    longDescription:
      "Most fabric sofas hold years of micro-grit, body oils, pet dander, and food residue invisible until extraction. Our process: pre-treat with a fabric-safe enzymatic solution → hot-water extraction with a truckmount-grade portable → blot dry → groom fibers. Couches typically dry within 4–6 hours. Microfiber, cotton, polyester, and linen all supported.",
    icon: "Sofa",
    photo: "/images/placeholder.svg",
    fromPrice: 150,
    unit: "piece",
    durationHours: { min: 1, max: 3 },
    isRecurring: false,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["sofa cleaning", "couch cleaning", "upholstery cleaning", "sectional cleaning"],
    idealFor: ["families with pets", "fabric sofas", "sectionals", "furnished rentals"],
    whenToBook: ["after visible staining", "after pet accidents", "every 12–18 months for maintenance"],
    bulletPoints: [
      "Pre-treatment for stains and high-traffic zones",
      "Hot-water extraction (truckmount-grade portable)",
      "Pet hair, dander, and odor removal",
      "Microfiber, cotton, polyester, linen, blends",
      "4–6 hour dry time",
    ],
  },
  {
    key: "small-furniture-cleaning",
    slug: "small-furniture-cleaning",
    category: "upholstery",
    name: "Small Furniture Cleaning",
    shortName: "Small Furniture",
    description: "Hot-water extraction for chairs, armchairs, ottomans, and accent pieces — same fiber-matched method as sofas, scaled to small pieces.",
    longDescription:
      "Dining chairs, accent armchairs, ottomans, vanity stools, and other small upholstered pieces accumulate grime just like sofas — but at a smaller scale. We use the same fabric-safe enzymatic pre-treatment and hot-water extraction process, matched to the fiber type. Most pieces complete in under an hour and dry within 4–6 hours. Bundle with sofa or mattress cleaning for the same visit.",
    icon: "Armchair",
    photo: "/images/placeholder.svg",
    fromPrice: 30,
    unit: "piece",
    durationHours: { min: 0.5, max: 1 },
    isRecurring: false,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["chair cleaning", "armchair cleaning", "ottoman cleaning", "dining chair cleaning", "accent chair cleaning"],
    idealFor: ["dining chairs", "armchairs", "ottomans", "vanity stools", "accent furniture"],
    whenToBook: ["after spills", "before guests", "alongside sofa or mattress cleaning"],
    bulletPoints: [
      "Per-piece pricing (chairs, armchairs, ottomans)",
      "Pre-treatment + hot-water extraction",
      "Microfiber, cotton, polyester, linen, blends",
      "4–6 hour dry time",
      "Bundle with sofa or mattress cleaning",
    ],
  },
  {
    key: "mattress-cleaning",
    slug: "mattress-cleaning",
    category: "upholstery",
    name: "Mattress Cleaning",
    shortName: "Mattress Cleaning",
    description: "Allergen and dust-mite mattress cleaning with UV sanitization — most people are surprised what comes out.",
    longDescription:
      "Mattresses absorb roughly 150 ml of sweat per night and accumulate dust mites, dead skin, and allergens over years. Our mattress process: HEPA vacuum → enzymatic pre-treatment → hot-water extraction at low moisture → UV-C sanitization pass → blot dry. Most queen/king mattresses are sleepable that night. Often booked together with sofa cleaning for whole-home allergen reduction.",
    icon: "Bed",
    photo: "/images/placeholder.svg",
    fromPrice: 120,
    unit: "piece",
    durationHours: { min: 1, max: 2 },
    isRecurring: false,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["mattress cleaning", "mattress sanitizing", "dust mite cleaning"],
    idealFor: ["allergy sufferers", "families with children", "pet owners"],
    whenToBook: ["after spills", "during allergy season", "every 12 months for hygiene"],
    bulletPoints: [
      "HEPA vacuum to remove surface allergens",
      "Enzymatic pre-treatment for stains and odor",
      "Low-moisture extraction",
      "UV-C sanitization pass",
      "Same-night sleepable",
    ],
  },
  {
    key: "rug-cleaning",
    slug: "rug-cleaning",
    category: "upholstery",
    name: "Area Rug Cleaning",
    shortName: "Rug Cleaning",
    description: "In-home or off-site cleaning for area rugs — wool, silk, synthetic, and antique. Per-piece pricing — we match method to fiber type.",
    longDescription:
      "Not all rugs handle hot-water extraction — wool, silk, and antique rugs need specialty treatment. Our team identifies fiber type and uses the appropriate method: low-moisture cleaning for delicate rugs, full extraction for synthetics, hand-cleaning for high-value antiques. Priced per piece (not per square foot) — quotes are flat, confirmed before work begins. Available in-home or off-site (pickup + return).",
    icon: "Square",
    photo: "/images/placeholder.svg",
    fromPrice: 80,
    unit: "piece",
    durationHours: { min: 1, max: 3 },
    isRecurring: false,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["rug cleaning", "area rug cleaning", "wool rug cleaning", "antique rug cleaning"],
    idealFor: ["wool rugs", "silk rugs", "antique rugs", "high-value area rugs"],
    whenToBook: ["when colors dull", "after pet accidents", "before storing or staging"],
    bulletPoints: [
      "Fiber identification before cleaning",
      "Per-piece flat pricing — no per-square-foot surprises",
      "Low-moisture for wool & silk",
      "Full extraction for synthetics",
      "In-home or off-site service",
      "Optional fringe restoration",
    ],
  },
  {
    key: "leather-cleaning",
    slug: "leather-cleaning",
    category: "upholstery",
    name: "Leather Sofa Cleaning & Conditioning",
    shortName: "Leather Cleaning",
    description: "Clean, condition, and restore the supple feel of leather furniture without damaging the finish.",
    longDescription:
      "Leather requires a different process than fabric. We clean with a pH-balanced leather-safe solution, condition the leather to restore moisture and prevent cracking, and apply a protective finish. Common services include cleaning aniline, semi-aniline, pigmented, and bonded leather. Most leather sofas are completed in under 2 hours.",
    icon: "Armchair",
    photo: "/images/placeholder.svg",
    fromPrice: 180,
    unit: "piece",
    durationHours: { min: 1, max: 3 },
    isRecurring: false,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["leather sofa cleaning", "leather conditioning", "leather furniture cleaning"],
    idealFor: ["leather sectionals", "aniline leather", "homes with dry indoor air"],
    whenToBook: ["when leather looks dry", "before cracking starts", "once or twice per year"],
    bulletPoints: [
      "pH-balanced leather-safe cleaning",
      "Deep conditioning to restore moisture",
      "Crack prevention treatment",
      "Aniline, semi-aniline, pigmented, bonded",
      "Optional protective finish",
    ],
  },
  {
    key: "auto-upholstery",
    slug: "auto-upholstery",
    category: "upholstery",
    name: "Auto Upholstery Cleaning",
    shortName: "Auto Upholstery",
    description: "Mobile cleaning for vehicle interiors — fabric seats, carpets, headliners, and trunk linings.",
    longDescription:
      "Mobile auto upholstery cleaning at your home or office. We handle fabric and cloth seats, carpets, floor mats, headliners, trunk liners, and door panels. Common asks: pet hair removal, coffee/food stains, mildew from water leaks, post-rideshare detailing. Most sedans complete in 2 hours, SUVs in 3 hours.",
    icon: "Car",
    photo: "/images/placeholder.svg",
    fromPrice: 140,
    unit: "piece",
    durationHours: { min: 1, max: 3 },
    isRecurring: false,
    pricingModel: "flat",
    addOnsModel: "list",
    searchTerms: ["auto upholstery cleaning", "car seat cleaning", "vehicle interior cleaning"],
    idealFor: ["rideshare drivers", "families", "pet owners", "used-car sellers"],
    whenToBook: ["after spills", "before resale", "after pet transport or rideshare use"],
    bulletPoints: [
      "Fabric & cloth seats",
      "Carpets and floor mats",
      "Headliners and trunk liners",
      "Pet hair removal",
      "Stain extraction (food, drink, oil)",
      "Mobile — we come to you",
    ],
  },
];

export const houseServices = services.filter((s) => s.category === "house");
export const upholsteryServices = services.filter((s) => s.category === "upholstery");

export function formatPrice(s: ServiceItem): string {
  if (s.pricingModel === "hourly" && s.perCleaner)
    return `from $${s.fromPrice}/hr per worker`;
  if (s.unit === "sqft") return `from $${s.fromPrice.toFixed(2)}/sq ft`;
  if (s.unit === "hour") return `from $${s.fromPrice}/hr`;
  if (s.unit === "piece") return `from $${s.fromPrice}/piece`;
  return `from $${s.fromPrice}`;
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
