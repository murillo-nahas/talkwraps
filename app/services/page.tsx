import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full wraps, fleet graphics, color change, storefronts, decals, and in-house design in Jacksonville, FL.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Print. Wrap. Install."
        description="One studio for vehicles, fleets, and storefronts — designed to sell and built to last in Florida weather."
      />

      <PageShell as="section" className="grid gap-4">
        {services.map((service, index) => (
          <ServiceCard
            key={service.slug}
            index={String(index + 1).padStart(2, "0")}
            title={service.title}
            summary={service.summary}
            detail={service.detail}
          />
        ))}
      </PageShell>

      <CtaBand />
    </>
  );
}
