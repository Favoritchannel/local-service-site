/**
 * FAQ content — keyed by audience (house vs upholstery vs general).
 * Wired into FAQPage JSON-LD schema for search + LLM citation.
 *
 * TODO: rewrite these answers with your real pricing, policies, and areas.
 */

import type { FaqEntry } from "@/lib/schema";
import { business, yearsInBusiness } from "@/content/business";

export const houseFaqs: FaqEntry[] = [
  {
    q: "How much does house cleaning cost?",
    a: "Standard recurring cleaning for a typical home (1,500–2,500 sq ft) starts at $150 per visit and usually lands $150–$300 depending on size. Deep cleaning starts at $250. Move-in/move-out cleaning starts at $350. Post-construction and office cleaning are hourly. Flat-rate services are quoted as a fixed price before any work begins — no surprises.",
  },
  {
    q: "Do you bring your own cleaning supplies?",
    a: "Yes. We bring all supplies — eco-friendly products and fresh cloths for every job. This prevents cross-contamination between homes and is one of the reasons clients trust us with sensitive surfaces.",
  },
  {
    q: "How long have you been in business?",
    a: `We have been operating for ${yearsInBusiness()} years with a background-checked team. Ask us for references in your area.`,
  },
  {
    q: "Are you licensed, bonded, and insured?",
    a: "Yes — fully licensed, bonded, and insured. Every team member is background-checked, and we can provide proof of insurance for property managers or HOAs on request.",
  },
  {
    q: "What's the difference between standard and deep cleaning?",
    a: "Standard cleaning is upkeep — bathrooms, kitchens, dusting, floors. Deep cleaning adds top-to-bottom detail work: ceiling fans, vents, baseboards, inside appliances (oven, fridge, microwave), vent hoods, glass fixtures, and a full sanitization pass. Most clients book deep cleaning once or twice a year, with standard cleaning weekly or bi-weekly between.",
  },
  {
    q: "Do you clean homes with pets?",
    a: "Yes — we work in homes with pets regularly. Pet-friendly products on request and our crew is trained to manage pet hair, dander, and litter areas. Just let us know about your pets when booking so we can plan accordingly.",
  },
  {
    q: "How quickly can you schedule a cleaning?",
    a: `For standard cleaning, we typically schedule within 3–5 days. Urgent same-week deep cleans and move-out cleanings are often possible depending on team availability — call ${business.phone} and we'll find an opening.`,
  },
  {
    q: "Which areas do you serve?",
    a: `We serve ${business.areasServed.join(", ")} and the surrounding area within a ${business.geo.radiusMiles}-mile radius of ${business.city}.`,
  },
  {
    q: "Do you offer one-time cleanings or only recurring?",
    a: "Both. Flat-rate one-time cleanings (deep clean, move-in/out, rental turnover) are common and pricing is fixed per visit. Post-construction and office cleaning are hourly. Recurring weekly or bi-weekly clients get priority scheduling.",
  },
  {
    q: "What if I'm not satisfied with the cleaning?",
    a: "We offer a 100% satisfaction guarantee. If something was missed, call us within 24 hours and we'll come back and address it at no charge.",
  },
];

export const upholsteryFaqs: FaqEntry[] = [
  {
    q: "How much does upholstery cleaning cost?",
    a: "A typical 3-seat fabric sofa runs $150–$220. A sectional starts around $250. Small furniture (chairs, armchairs, ottomans) starts at $30 per piece. Mattress cleaning is $120 per piece (queen/king). Area rugs start at $80 per piece. We quote per piece, not per hour.",
  },
  {
    q: "What's the upholstery cleaning process?",
    a: "We start with a HEPA vacuum pass to remove surface dust and pet hair. Then we apply a fabric-safe enzymatic pre-treatment to break down body oils and stains. Hot-water extraction with a truckmount-grade portable pulls the grime out (you'll see the dirty water). Finally we groom the fibers and the piece dries in 4–6 hours.",
  },
  {
    q: "How long does the sofa take to dry?",
    a: "Most fabric sofas are dry to the touch in 4–6 hours and fully dry within 12 hours. We use low-moisture extraction and air movers when needed to speed drying. You can usually sit on the couch the same evening.",
  },
  {
    q: "Will upholstery cleaning damage my fabric?",
    a: "No — we identify the fabric type before cleaning and match the method to it. Microfiber, cotton, polyester, linen, and blends all handle hot-water extraction. Wool, silk, and antique pieces get low-moisture cleaning. Leather has its own pH-balanced cleaning + conditioning process.",
  },
  {
    q: "Can you remove pet stains and odors?",
    a: "Yes. Pet urine, vomit, and dander odors are removed with enzymatic pre-treatment that breaks down the proteins causing odor (not just masking with fragrance). For deep pet odor saturation, we sometimes recommend a second pass or sub-surface treatment for full removal.",
  },
  {
    q: "Do you clean small furniture like chairs and ottomans?",
    a: "Yes. Small furniture cleaning starts at $30 per piece for dining chairs, armchairs, ottomans, vanity stools, and other accent pieces. Same fabric-safe process as sofas, scaled to the smaller piece. Most pieces complete in under an hour and dry in 4–6 hours.",
  },
  {
    q: "Do you offer mobile auto upholstery cleaning?",
    a: "Yes. We come to your home or office and clean fabric/cloth seats, carpets, headliners, and trunk liners. Most sedans complete in 2 hours, SUVs in 3 hours. Common asks include pet hair, food stains, mildew from leaks, and post-rideshare cleaning.",
  },
  {
    q: "What about mattress cleaning?",
    a: "Mattress cleaning removes years of sweat, dead skin, dust mites, and allergens. Process: HEPA vacuum → enzymatic pre-treatment → low-moisture extraction → UV-C sanitization → blot dry. Most mattresses are sleepable that night. Common with parents of young children and allergy sufferers.",
  },
  {
    q: "Can you clean wool or silk rugs?",
    a: "Yes — we identify fiber type before any cleaning. Wool and silk get specialty low-moisture treatment. Antique rugs often go off-site for hand-cleaning. Synthetic rugs handle full hot-water extraction. Per-piece pricing starts at $80 — flat-rate, not per square foot.",
  },
  {
    q: "How soon can you book an upholstery cleaning?",
    a: `Most upholstery jobs can be scheduled within 2–4 days. Call ${business.phone} or use the quote form — we typically respond within an hour during business hours.`,
  },
];

export const generalFaqs: FaqEntry[] = [
  {
    q: "What areas do you serve?",
    a: `We serve ${business.areasServed.join(", ")} and the surrounding area within a ${business.geo.radiusMiles}-mile radius of ${business.city}.`,
  },
  {
    q: "How do I get a quote?",
    a: `Call ${business.phone} or fill out our online quote form. We respond within an hour during business hours and provide a fixed price — no hourly surprises.`,
  },
  {
    q: "What payment methods do you accept?",
    a: `We accept ${business.paymentMethods.join(", ")}.`,
  },
  {
    q: "Are you eco-friendly?",
    a: "Yes. We use eco-friendly products by default and bring fresh cloths for every job to prevent cross-contamination. Pet-friendly and allergy-conscious products available on request.",
  },
];

export const serviceFaqs: Record<string, FaqEntry[]> = {
  "standard-cleaning": [
    {
      q: "What is included in standard house cleaning?",
      a: "Standard cleaning covers the recurring essentials: kitchen surfaces, bathroom cleaning, dusting, vacuuming, mopping, trash, and a general reset of lived-in areas. It is designed for upkeep, not months of accumulated detail work.",
    },
    {
      q: "How often should I book standard cleaning?",
      a: "Most busy homes choose weekly or bi-weekly service. Weekly fits homes with kids, pets, or frequent cooking; bi-weekly works well for lower-traffic homes that can maintain themselves between visits.",
    },
    {
      q: "Should I start with a deep clean first?",
      a: "Usually yes. If the home has not been professionally cleaned recently, a deep clean resets the baseline so recurring visits stay efficient and consistent.",
    },
    {
      q: "Will I get the same team every visit?",
      a: "For recurring clients, we prioritize same-team consistency so the crew learns your home, preferences, and surfaces instead of starting over every visit.",
    },
  ],
  "deep-cleaning": [
    {
      q: "When do I need deep cleaning instead of standard cleaning?",
      a: "Choose deep cleaning when the home needs a reset: before guests, after a long gap, at season change, before starting recurring service, or when baseboards, vents, appliance grease, and bathroom buildup need attention.",
    },
    {
      q: "How long does deep cleaning take?",
      a: "Most deep cleans take 4–8 hours depending on square footage, condition, pets, and appliance scope.",
    },
    {
      q: "Do you clean inside appliances during a deep clean?",
      a: "Yes. Deep cleaning can include interior microwave, fridge, oven, stovetop, and vent hood work, which are typically outside the scope of a standard recurring clean.",
    },
    {
      q: "How much does deep cleaning cost?",
      a: "Deep cleaning starts at $250 and commonly lands around $500–$800 for medium-size homes depending on size and condition.",
    },
  ],
  "move-in-out": [
    {
      q: "What is included in move-in / move-out cleaning?",
      a: "The flat rate covers window sills and tracks, doors and baseboards, deep cleaning of all surfaces (excluding walls), cabinet exteriors and handles, light switch / outlet plates, and floors. Cabinet interiors, inside-appliance cleaning (oven, fridge, dishwasher), interior window glass, and wall washing are available as paid add-ons — discussed at quote stage.",
    },
    {
      q: "Why are cabinet interiors and appliance interiors charged separately?",
      a: "Empty-home cleaning varies a lot from job to job depending on how many cabinets and which appliances need interior detail. Pricing those separately keeps the base rate predictable and gives you full transparency on what each add-on costs before the team starts.",
    },
    {
      q: "Will move-out cleaning help with my deposit?",
      a: "It gives you the best chance by addressing the surfaces landlords commonly inspect — windows, sills, tracks, baseboards, switches, floors. For deposit-critical jobs, we recommend also booking the cabinet interior and inside-appliance add-ons.",
    },
    {
      q: "Should the home be empty before the cleaning?",
      a: "Yes. Empty homes clean faster, more thoroughly, and more cost-effectively because the crew can reach every cabinet, shelf, and floor edge.",
    },
  ],
  "sofa-cleaning": [
    {
      q: "How much does sofa cleaning cost?",
      a: "A typical fabric sofa starts at $150, while larger sectionals usually start around $250. Final pricing depends on size, fabric, pet hair, odor, and stain severity.",
    },
    {
      q: "How long does a sofa take to dry?",
      a: "Most fabric sofas dry to the touch in 4–6 hours and are fully dry within about 12 hours depending on airflow and humidity.",
    },
    {
      q: "Can sofa cleaning remove pet odor?",
      a: "Often yes. We use enzymatic treatment so odor-causing proteins are broken down rather than covered with fragrance.",
    },
    {
      q: "What fabrics can you clean?",
      a: "We inspect first and match the method to the fiber. Common supported fabrics include microfiber, polyester, cotton, linen blends, and many other upholstery textiles.",
    },
  ],
};
