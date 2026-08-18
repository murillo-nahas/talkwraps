"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/lib/site";
import { site } from "@/lib/site";

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function GalleryLightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: {
  item: GalleryItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocus = useRef<HTMLElement | undefined>(undefined);

  useEffect(() => {
    const root = dialogRef.current;

    if (!root) {
      return;
    }

    previousFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : undefined;

    const nodes = root.querySelectorAll<HTMLElement>(FOCUSABLE);
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const previousOverflow = document.body.style.overflow;

    first?.focus();
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        onNext();
      }

      if (event.key === "ArrowLeft") {
        onPrev();
      }

      if (event.key !== "Tab" || !first || !last) {
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();

        return;
      }

      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus.current?.focus();
    };
  }, [item.id, onClose, onNext, onPrev]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-lightbox-title"
        className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-panel md:grid-cols-[1.3fr_0.7fr]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative bg-black">
          <Image
            src={item.src}
            alt={item.title}
            width={item.width}
            height={item.height}
            className="h-auto max-h-[78vh] w-full object-contain"
            sizes="(max-width: 768px) 100vw, 60vw"
            priority
          />
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <div className="flex flex-wrap gap-2">
              <p className="rounded-full bg-violet-600 px-2.5 py-1 text-[11px] font-medium text-white">
                {item.category}
              </p>
              <p className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-300">
                {item.vehicle}
              </p>
            </div>
            <h2
              id="gallery-lightbox-title"
              className="mt-4 text-2xl font-semibold text-white"
            >
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              {item.description}
            </p>
            <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
              {site.location}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onPrev}
              className="cursor-pointer rounded-full border border-white/10 px-3 py-1.5 text-sm text-zinc-300 hover:text-white"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={onNext}
              className="cursor-pointer rounded-full border border-white/10 px-3 py-1.5 text-sm text-zinc-300 hover:text-white"
            >
              Next →
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/50 text-white"
          aria-label="Close preview"
        >
          ×
        </button>
      </div>
    </div>
  );
}
