"use client";

import dynamic from "next/dynamic";

const ServiceAreaMap = dynamic(() => import("@/components/ServiceAreaMap").then((m) => m.ServiceAreaMap), {
  ssr: false,
  loading: () => (
    <div className="w-full aspect-[16/10] md:aspect-[16/9] rounded-lg bg-accent-beige-soft border border-border flex items-center justify-center">
      <p className="text-[13px] text-muted">Loading service area map…</p>
    </div>
  ),
});

export function ServiceAreaMapClient() {
  return <ServiceAreaMap />;
}
