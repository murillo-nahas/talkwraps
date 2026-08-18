import Link from "next/link";
import { nav } from "@/lib/site";

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function NavLinks({
  pathname,
  variant,
  onNavigate,
}: {
  pathname: string;
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  return (
    <nav
      className={
        variant === "desktop"
          ? "hidden items-center gap-8 md:flex"
          : "flex flex-col gap-3"
      }
    >
      {nav.map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={
              variant === "desktop"
                ? `relative text-sm transition-colors ${
                    active ? "text-white" : "text-zinc-400 hover:text-white"
                  }`
                : `text-base ${active ? "text-accent" : "text-zinc-300"}`
            }
          >
            {item.label}
            {variant === "desktop" && active ? (
              <span className="absolute -bottom-1 left-0 h-px w-full bg-accent" />
            ) : undefined}
          </Link>
        );
      })}
    </nav>
  );
}
