"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { NavLinks } from "@/components/NavLinks";
import { PageShell } from "@/components/PageShell";
import { site } from "@/lib/site";

export function SiteNav({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <PageShell className="flex h-16 items-center justify-between">
        {children}
        <NavLinks pathname={pathname} variant="desktop" />
        <a
          href={site.phoneHref}
          className="hidden items-center gap-2 rounded-full border border-accent/50 px-4 py-1.5 text-sm text-white transition-colors hover:border-accent hover:bg-accent/10 md:inline-flex"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          {site.phone}
        </a>
        <button
          type="button"
          className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/10 text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex w-4 flex-col gap-1">
            <span className="h-px w-full bg-white" />
            <span className="h-px w-full bg-white" />
            <span className="h-px w-3 bg-white" />
          </span>
        </button>
      </PageShell>

      {open ? (
        <div className="border-t border-white/5 bg-background/95 py-4 md:hidden">
          <PageShell>
            <NavLinks
              pathname={pathname}
              variant="mobile"
              onNavigate={() => setOpen(false)}
            />
            <a
              href={site.phoneHref}
              className="mt-3 block pt-2 text-sm text-accent"
            >
              {site.phone}
            </a>
          </PageShell>
        </div>
      ) : undefined}
    </>
  );
}
