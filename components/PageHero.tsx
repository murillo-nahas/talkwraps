import { GlowOrb } from "@/components/GlowOrb";
import { PageShell } from "@/components/PageShell";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden pt-16 pb-10 sm:pt-20">
      <GlowOrb className="-top-10 left-0 h-56 w-56 bg-violet-700/25" />
      <PageShell>
        <p className="font-mono text-[11px] tracking-[0.28em] text-accent uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
          {description}
        </p>
      </PageShell>
    </section>
  );
}
