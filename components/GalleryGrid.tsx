"use client";

import { useEffect, useState } from "react";
import { GalleryCard } from "@/components/GalleryCard";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import {
  galleryFilters,
  galleryItems,
  type GalleryFilter,
} from "@/lib/site";

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [active, setActive] = useState<number>();

  const items =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.vehicle === filter);

  const selected = active === undefined ? undefined : items[active];

  useEffect(() => {
    setActive(undefined);
  }, [filter]);

  function step(delta: number) {
    setActive((index) => {
      if (index === undefined) {
        return 0;
      }

      return (index + delta + items.length) % items.length;
    });
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {galleryFilters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors ${
              filter === item
                ? "border-accent bg-accent/15 text-white"
                : "border-white/10 text-zinc-400 hover:border-accent/50 hover:bg-accent/10 hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, index) => (
          <GalleryCard
            key={item.id}
            item={item}
            priority={index < 3}
            onOpen={() => setActive(index)}
          />
        ))}
      </div>

      {selected ? (
        <GalleryLightbox
          item={selected}
          onClose={() => setActive(undefined)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      ) : undefined}
    </div>
  );
}
