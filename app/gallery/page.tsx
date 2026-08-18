import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A lookbook of TalkWraps work — vehicles, fleets, color change, and commercial installs.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Work that moves."
        description="Vans, trailers, and trucks wrapped in Jacksonville — hover a job for the story, click to open the preview."
      />

      <PageShell as="section">
        <GalleryGrid />
      </PageShell>

      <CtaBand />
    </>
  );
}
