/**
 * Service-area cities. Each gets a programmatic /locations/[slug] page for
 * local SEO. This template ships 3 placeholder cities so you can see the
 * pattern; add one entry per city/town you actually serve.
 *
 * TODO: replace with your real service areas (coordinates, neighborhoods,
 * landmarks, and blurbs). The primary city gets `isPrimary: true`.
 */

export interface Location {
  slug: string;
  city: string;
  state: string;
  zip?: string;
  isPrimary?: boolean;
  geo: { lat: number; lng: number };
  neighborhoods: string[];
  landmarks: string[];
  blurb: string;
  serviceFocus: ("house" | "upholstery")[];
}

export const locations: Location[] = [
  {
    slug: "your-city",
    city: "Your City",
    state: "ST",
    zip: "00000",
    isPrimary: true,
    geo: { lat: 39.8283, lng: -98.5795 },
    neighborhoods: [
      "Downtown",
      "North End",
      "West Side",
      "Riverside",
      "Old Town",
    ],
    landmarks: ["City Park", "Main Street", "Central Station"],
    blurb:
      "Our primary service area. From downtown condos to family homes on the north end, this is where the majority of our recurring clients live and work.",
    serviceFocus: ["house", "upholstery"],
  },
  {
    slug: "springfield",
    city: "Springfield",
    state: "ST",
    zip: "00001",
    geo: { lat: 39.9, lng: -98.6 },
    neighborhoods: ["Uptown", "Lakeview", "Green Hills", "Midtown"],
    landmarks: ["Springfield Commons", "Lakeview Park"],
    blurb:
      "A short drive from our home base, Springfield families book us for both recurring cleaning and seasonal deep cleans.",
    serviceFocus: ["house", "upholstery"],
  },
  {
    slug: "riverside",
    city: "Riverside",
    state: "ST",
    zip: "00002",
    geo: { lat: 39.75, lng: -98.5 },
    neighborhoods: ["Riverfront", "The Heights", "Meadowbrook"],
    landmarks: ["Riverside Marina", "Meadowbrook Trail"],
    blurb:
      "Riverside's waterfront and hillside neighborhoods round out our southern coverage with steady recurring demand.",
    serviceFocus: ["house", "upholstery"],
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
