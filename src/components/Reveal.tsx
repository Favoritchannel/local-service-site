"use client";

import { useReveal } from "@/hooks/useReveal";
import type { ElementType, ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  /** Set to false to keep observing on every entry (default: true) */
  once?: boolean;
};

/**
 * Reveal — wraps any element with the `.reveal` utility class and an
 * IntersectionObserver-driven `is-visible` toggle. CSS-only animation,
 * no framer-motion. `prefers-reduced-motion` makes the content visible
 * immediately. Optional `delay` prop adds inline transition-delay.
 */
export function Reveal({
  as: Tag = "div",
  children,
  className = "",
  delay,
  threshold,
  once,
}: RevealProps) {
  const ref = useReveal<HTMLElement>({ threshold, once });
  const style = delay ? { transitionDelay: `${delay}ms` } : undefined;
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
