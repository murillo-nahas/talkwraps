import { ButtonLink } from "@/components/Button";
import { GlowOrb } from "@/components/GlowOrb";
import { PageShell } from "@/components/PageShell";
import { StudioCard } from "@/components/StudioCard";
import { features, highlights, home } from "@/lib/site";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <GlowOrb className="-top-24 left-10 h-80 w-80 bg-violet-700/30" />
      <GlowOrb className="top-40 right-0 h-96 w-96 bg-fuchsia-700/20" />

      <PageShell
        as="section"
        className="grid items-center gap-12 pt-16 pb-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20"
      >
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {home.badge}
          </p>

          <h1 className="mt-7 text-5xl leading-[0.95] font-semibold tracking-tight text-white sm:text-7xl">
            {home.headline}
            <span className="mt-1 block text-accent">
              {home.accentLines[0]}
              <br />
              {home.accentLines[1]}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
            {home.body}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">
              Get a Free Quote
              <span aria-hidden>→</span>
            </ButtonLink>
            <ButtonLink href="/gallery" variant="ghost">
              View Gallery
            </ButtonLink>
          </div>
        </div>

        <StudioCard />
      </PageShell>

      <PageShell as="section" className="grid gap-8 py-14 md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title}>
            <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
            <p className="mt-2 font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
              {item.label}
            </p>
          </div>
        ))}
      </PageShell>

      <PageShell as="section" className="grid gap-4 pb-8 md:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.index}
            className="rounded-3xl border border-white/10 bg-white/3 p-6"
          >
            <p className="font-mono text-xs text-accent">{feature.index}</p>
            <h3 className="mt-5 text-xl font-semibold text-white">
              {feature.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{feature.body}</p>
          </article>
        ))}
      </PageShell>
    </div>
  );
}
