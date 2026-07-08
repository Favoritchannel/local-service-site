import type { Metadata, Viewport } from "next";
import { Manrope, Libre_Caslon_Text } from "next/font/google";
import { business } from "@/content/business";
import { WebMcpTools } from "@/components/WebMcpTools";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const libreCaslon = Libre_Caslon_Text({
  variable: "--font-libre-caslon",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: `${business.brand} — House & Upholstery Cleaning in ${business.city}`,
    template: `%s | ${business.brand}`,
  },
  description:
    `House and upholstery cleaning serving ${business.city} and the surrounding area. Licensed, bonded, insured. Call ${business.phone} for a free quote.`,
  applicationName: business.brand,
  authors: [{ name: business.owner.name }],
  creator: business.legalName,
  publisher: business.legalName,
  formatDetection: { telephone: true, address: true, email: true },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    siteName: business.brand,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: `${business.brand} — House & Upholstery Cleaning in ${business.city}`,
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#1f2937",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${libreCaslon.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-bg text-ink">
        {children}
        <WebMcpTools />
      </body>
    </html>
  );
}
