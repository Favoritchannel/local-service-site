"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { business } from "@/content/business";

type NavItem = { label: string; href: string };

const NAV_DESKTOP: NavItem[] = [
  { label: "Upholstery", href: "/upholstery-cleaning" },
  { label: "House cleaning", href: "/house-cleaning" },
  { label: "Areas", href: "/service-areas" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const NAV_OVERLAY: NavItem[] = [
  { label: "Upholstery cleaning", href: "/upholstery-cleaning" },
  { label: "House cleaning", href: "/house-cleaning" },
  { label: "Service areas", href: "/service-areas" },
  { label: "Locations", href: "/locations" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Masthead({ variant = "default" }: { variant?: "default" | "minimal" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass border-b border-[rgba(74,49,77,0.08)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div
          className={`shell flex items-center justify-between transition-[height] duration-300 ${
            scrolled ? "h-[64px]" : "h-[80px]"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5" aria-label={`${business.brand} home`}>
            <Image
              src="/images/logo/logo.svg"
              alt={business.brand}
              width={140}
              height={32}
              priority
              className="h-7 md:h-8 w-auto"
            />
          </Link>

          <nav
            className="hidden lg:flex items-center gap-9"
            style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}
          >
            {variant === "default" &&
              NAV_DESKTOP.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="text-ink-soft hover:text-brand transition-colors"
                >
                  {n.label}
                </Link>
              ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${business.phoneE164}`}
              className="hidden sm:inline-flex items-center gap-2 text-[12px] font-semibold text-brand-deep hover:text-brand transition-colors tnum tracking-wider"
            >
              <Phone size={14} strokeWidth={1.8} aria-hidden />
              {business.phone}
            </a>
            <Link
              href="/contact"
              className="hidden md:inline-flex btn btn-primary btn-sm"
            >
              Get a quote
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-ink hover:text-brand transition-colors"
            >
              <Menu size={22} strokeWidth={1.6} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Spacer so content doesn't sit under the fixed nav */}
      <div className="h-[80px]" aria-hidden />

      {/* Fullscreen overlay menu (mobile + tablet) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "var(--brand-deep)" }}
      >
        <div className="shell h-[80px] flex items-center justify-between border-b border-[rgba(255,255,255,0.08)]">
          <Image
            src="/images/logo/logo-light.svg"
            alt={business.brand}
            width={140}
            height={32}
            className="h-8 w-auto"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-white/80 hover:text-brand-fixed"
          >
            <X size={22} strokeWidth={1.6} aria-hidden />
          </button>
        </div>

        <div className="shell pt-16 md:pt-24 pb-16 flex flex-col gap-14 lg:flex-row lg:items-end lg:justify-between">
          <nav>
            <ul className="space-y-3 md:space-y-4">
              {NAV_OVERLAY.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    style={{ fontFamily: "var(--font-libre-caslon)" }}
                    className="text-[32px] md:text-[44px] lg:text-[56px] tracking-[-0.015em] leading-[1.05] block text-white hover:text-brand-fixed hover:italic transition-all"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-5 lg:text-right">
            <a
              href={`tel:${business.phoneE164}`}
              className="block text-[20px] md:text-[24px] tnum tracking-tight font-medium text-white hover:text-brand-fixed transition"
            >
              <Phone size={18} strokeWidth={1.5} className="inline-block mr-2 -mt-1" aria-hidden />
              {business.phone}
            </a>
            <a
              href={`mailto:${business.email}`}
              className="block text-[14px] text-white/60 hover:text-white transition tracking-wider uppercase"
            >
              {business.email}
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-on-dark inline-flex mt-4"
            >
              Reserve your quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
