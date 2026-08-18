import { ButtonLink } from "@/components/Button";
import { GlowOrb } from "@/components/GlowOrb";
import { PageShell } from "@/components/PageShell";

export function CtaBand() {
  return (
    <PageShell as="section" className="mt-20">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/3 px-6 py-10 sm:px-10">
        <GlowOrb className="-right-10 -bottom-16 h-48 w-48 bg-fuchsia-600/25" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
              Ready when you are
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Get a free quote for your wrap.
            </h2>
          </div>
          <ButtonLink href="/contact">
            Get a Free Quote
            <span aria-hidden>→</span>
          </ButtonLink>
        </div>
      </div>
    </PageShell>
  );
}
