/**
 * Customer reviews shown on the site. These are placeholder samples.
 *
 * TODO: replace with your real reviews. Keep the reviewer name + platform
 * source for attribution/ToS compliance. Set `featured: true` to surface a
 * review in the homepage carousel.
 */

export type ReviewPlatform = "google" | "thumbtack" | "yelp" | "facebook" | "trustindex";
export type ReviewService = "house" | "upholstery" | "both";

export interface Review {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  platform: ReviewPlatform;
  service: ReviewService;
  quote: string;
  verified?: boolean;
  city?: string;
  featured?: boolean;
  /**
   * Direct deep-link to this individual review on its platform. If not set,
   * the carousel falls back to the platform's all-reviews page
   * (see `platformUrl()` in `src/lib/review-link.ts`).
   */
  url?: string;
}

export const reviews: Review[] = [
  {
    id: "sample-review-1",
    author: "Sample Customer",
    rating: 5,
    date: "2026-05-15",
    platform: "google",
    service: "upholstery",
    quote:
      "Booked an upholstery cleaning for a furnished rental. The team was responsive with the quote and scheduling, and the result was great — removed pet hair and residual dust. Detailed work and good communication throughout.",
    featured: true,
  },
  {
    id: "sample-review-2",
    author: "Sample Customer",
    rating: 5,
    date: "2026-04-12",
    platform: "google",
    service: "upholstery",
    quote:
      "Had a sectional and a mattress cleaned. Very professional and methodical — the amount of grime extracted from the couch was surprising. Well worth it for how meticulously it was done.",
    featured: true,
  },
  {
    id: "sample-review-3",
    author: "Sample Customer",
    rating: 5,
    date: "2026-03-06",
    platform: "google",
    service: "house",
    quote:
      "Great experience. Even for regular cleanings, the standard felt as high as a deep clean, and they took care of details a previous company overlooked. Very trustworthy and professional. Highly recommend.",
    featured: true,
  },
  {
    id: "sample-review-4",
    author: "Sample Customer",
    rating: 5,
    date: "2026-02-04",
    platform: "thumbtack",
    service: "house",
    quote:
      "Incredibly responsive, friendly, and professional. The team worked fast but stayed detailed. My house looks and smells fantastic. They worked around my schedule too.",
    verified: true,
    featured: true,
  },
  {
    id: "sample-review-5",
    author: "Sample Customer",
    rating: 5,
    date: "2026-01-08",
    platform: "google",
    service: "house",
    quote:
      "Attentive to details and efficient with their time. We have a busy house and it always feels refreshed once they are done. Definitely recommend.",
  },
];

export const featuredReviews = reviews.filter((r) => r.featured);

export function reviewsByService(service: ReviewService): Review[] {
  if (service === "both") return reviews;
  return reviews.filter((r) => r.service === service || r.service === "both");
}

export function aggregateRating() {
  const total = reviews.length;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return {
    ratingValue: total ? sum / total : 0,
    reviewCount: total,
    bestRating: 5,
    worstRating: 1,
  };
}
