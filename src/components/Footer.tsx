import Link from "next/link";
import Image from "next/image";
import { business, yearsInBusiness } from "@/content/business";
import { locations } from "@/content/locations";

const SOCIALS = [
  { href: business.social.googleBusinessProfile, label: "Google" },
  { href: business.social.instagram, label: "Instagram" },
  { href: business.social.facebook, label: "Facebook" },
  { href: business.social.linkedin, label: "LinkedIn" },
  { href: business.social.youtube, label: "YouTube" },
];

export function Footer() {
  const years = yearsInBusiness();

  return (
    <footer className="relative bg-accent-plum text-white/75 overflow-hidden">
      {/* Decorative pink-lavender hairline + halo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-px bg-gradient-to-r from-transparent via-brand-fixed to-transparent" />
      <div
        className="absolute -top-32 left-1/4 w-[420px] h-[420px] pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, rgba(222,188,223,0.18) 0%, rgba(74,49,77,0) 70%)",
        }}
        aria-hidden
      />

      <div className="shell relative py-20 md:py-24">
        <div className="grid md:grid-cols-12 gap-12 md:gap-10">
          <div className="md:col-span-5">
            <Image
              src="/images/logo/logo-light.svg"
              alt={business.brand}
              width={180}
              height={42}
              className="h-9 w-auto mb-7"
            />
            <p
              style={{ fontFamily: "var(--font-libre-caslon)" }}
              className="text-[22px] md:text-[26px] leading-[1.25] tracking-[-0.005em] text-white/90 mb-6 max-w-md"
            >
              {business.tagline}
            </p>
            <p className="max-w-md text-[14px] leading-relaxed text-white/65">
              House and upholstery cleaning serving {business.city} and the surrounding
              area for {years} years. Licensed, bonded, insured. Same team every visit.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.18em] font-semibold">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/55 hover:text-brand-fixed transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-fixed/70 mb-5">
              Contact
            </h3>
            <address className="not-italic text-[14px] leading-relaxed space-y-2.5 text-white/70">
              <div>
                <a
                  href={`tel:${business.phoneE164}`}
                  className="tnum text-white hover:text-brand-fixed transition font-medium"
                >
                  {business.phone}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${business.email}`}
                  className="hover:text-brand-fixed transition"
                >
                  {business.email}
                </a>
              </div>
              <div className="text-white/55">{business.address.street}</div>
              <div className="text-white/55">
                {business.address.city}, {business.address.region} {business.address.postalCode}
              </div>
            </address>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-fixed/70 mb-5">
              Hours
            </h3>
            <ul className="text-[14px] tnum leading-relaxed space-y-1.5 text-white/70">
              <li className="text-white">Mon–Sat</li>
              <li>8:00 AM – 5:00 PM</li>
              <li>Sun closed</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-fixed/70 mb-5">
              Explore
            </h3>
            <ul className="text-[14px] leading-relaxed space-y-1.5 text-white/70">
              <li>
                <Link href="/upholstery-cleaning" className="hover:text-brand-fixed transition">
                  Upholstery
                </Link>
              </li>
              <li>
                <Link href="/house-cleaning" className="hover:text-brand-fixed transition">
                  House cleaning
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="hover:text-brand-fixed transition">
                  Service areas
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-fixed transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-brand-fixed transition">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-fixed transition">
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-fixed/70 mb-4">
            Areas served
          </h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/65">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/locations/${l.slug}`}
                  className="hover:text-brand-fixed transition"
                >
                  {l.city}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/service-areas"
                className="text-brand-fixed hover:text-brand-fixed-bright transition italic"
                style={{ fontFamily: "var(--font-libre-caslon)" }}
              >
                + more neighborhoods →
              </Link>
            </li>
          </ul>
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12px] text-white/40">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <p>
              © {new Date().getFullYear()} {business.legalName}. All rights reserved.
            </p>
            <Link
              href="/privacy-policy"
              className="hover:text-brand-fixed transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-brand-fixed transition-colors underline-offset-4 hover:underline"
            >
              Terms & Conditions
            </Link>
          </div>
          <p className="flex flex-wrap items-center gap-x-3">
            <span>Licensed · Bonded · Insured</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
