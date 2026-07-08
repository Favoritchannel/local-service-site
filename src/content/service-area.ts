/**
 * Service-area map data. Used by ServiceAreaMap.tsx (react-leaflet) to render
 * city markers + the coverage circle.
 *
 * TODO: set MAP_CENTER to your base, SERVICE_RADIUS_MILES to your coverage,
 * and list the cities/neighborhoods you serve.
 */

export interface ServiceZone {
  name: string;
  city?: string;
  geo: { lat: number; lng: number };
  /** Approximate coverage radius in miles for this zone */
  radiusMiles?: number;
  /** Optional link to the location page */
  href?: string;
  /** Tier: primary cities get larger emphasis */
  tier: "primary" | "neighborhood";
}

/** Map center — your base of operations (neutral US center placeholder). */
export const MAP_CENTER = { lat: 39.8283, lng: -98.5795 };

/** Whole-area service radius */
export const SERVICE_RADIUS_MILES = 30;

export const serviceZones: ServiceZone[] = [
  // Primary cities (linked location pages)
  { name: "Your City", city: "Your City", geo: { lat: 39.8283, lng: -98.5795 }, radiusMiles: 6, tier: "primary", href: "/locations/your-city" },
  { name: "Springfield", city: "Springfield", geo: { lat: 39.9, lng: -98.6 }, radiusMiles: 4, tier: "primary", href: "/locations/springfield" },
  { name: "Riverside", city: "Riverside", geo: { lat: 39.75, lng: -98.5 }, radiusMiles: 4, tier: "primary", href: "/locations/riverside" },

  // Neighborhood markers (no dedicated pages — discoverable via /locations/your-city)
  { name: "Downtown", geo: { lat: 39.83, lng: -98.58 }, tier: "neighborhood" },
  { name: "North End", geo: { lat: 39.85, lng: -98.58 }, tier: "neighborhood" },
  { name: "West Side", geo: { lat: 39.83, lng: -98.62 }, tier: "neighborhood" },
  { name: "Old Town", geo: { lat: 39.82, lng: -98.56 }, tier: "neighborhood" },
];
