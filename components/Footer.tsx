import Link from "next/link";
import { GlowOrb } from "@/components/GlowOrb";
import { Logo } from "@/components/Logo";
import { PageShell } from "@/components/PageShell";
import { contacts, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/8">
      <GlowOrb className="-top-24 left-1/4 h-56 w-56 bg-violet-700/20" />
      <PageShell className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-zinc-300">{site.description}</p>
          <p className="text-sm font-medium text-accent">{site.tagline}</p>
          <p className="text-sm text-zinc-400">{site.location}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            Pages
          </h2>
          <ul className="space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Contact">
          <h2 className="mb-4 font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            Contact
          </h2>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            {contacts.map((item) => (
              <li key={item.label}>
                {"href" in item && item.href ? (
                  <a
                    href={item.href}
                    className="hover:text-white"
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span>{item.value}</span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </PageShell>

      <div className="border-t border-white/8">
        <PageShell className="py-5">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </PageShell>
      </div>
    </footer>
  );
}
