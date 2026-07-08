/**
 * Resolve a click target for a Review.
 *
 * Per-review deep-links (review.url) take precedence — set these to specific
 * Google Maps review URLs or platform review pages when you have them.
 *
 * Fallback: link to the platform's "all reviews" surface (Google Business
 * Profile for Google, the platform profile otherwise).
 */

import { business } from "@/content/business";
import type { Review, ReviewPlatform } from "@/content/reviews";

export function platformUrl(platform: ReviewPlatform): string {
  switch (platform) {
    case "google":
      return business.social.googleBusinessProfile;
    case "thumbtack":
      return business.social.thumbtack;
    case "trustindex":
      return business.social.trustindex;
    case "yelp":
    case "facebook":
    default:
      return business.social.googleBusinessProfile;
  }
}

export function reviewHref(review: Review): string {
  return review.url || platformUrl(review.platform);
}

export function platformLabel(platform: ReviewPlatform): string {
  switch (platform) {
    case "google":
      return "Google";
    case "thumbtack":
      return "Thumbtack";
    case "trustindex":
      return "Trustindex";
    case "yelp":
      return "Yelp";
    case "facebook":
      return "Facebook";
  }
}
