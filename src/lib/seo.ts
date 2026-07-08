import type { Metadata } from "next";
import { business } from "@/content/business";

const SITE = business.url;

interface BuildMetaInput {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/og-default.png",
  keywords,
}: BuildMetaInput): Metadata {
  const url = new URL(path, SITE).toString();
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: business.brand,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: `${business.brand} — ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: {
      icon: [
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    other: {
      "geo.region": `${business.country}-${business.region}`,
      "geo.placename": business.city,
      "geo.position": `${business.geo.lat};${business.geo.lng}`,
      ICBM: `${business.geo.lat}, ${business.geo.lng}`,
    },
  };
}
