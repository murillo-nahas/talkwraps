import type { Metadata } from "next";
import Image from "next/image";
import { ContactList } from "@/components/ContactList";
import { GlowOrb } from "@/components/GlowOrb";
import { PageShell } from "@/components/PageShell";
import { aboutPhoto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "TalkWraps is a Jacksonville wrap studio — design, print, and install in-house. We speak English, Spanish, and Portuguese.",
};

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <GlowOrb className="-top-16 left-0 h-72 w-72 bg-violet-700/25" />
      <GlowOrb className="right-0 bottom-10 h-64 w-64 bg-fuchsia-700/15" />

      <PageShell
        as="section"
        className="grid items-start gap-12 pt-16 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20"
      >
        <div>
          <p className="font-mono text-[11px] tracking-[0.28em] text-accent uppercase">
            About TalkWraps
          </p>
          <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl">
            We wrap your vision{" "}
            <span className="bg-linear-to-r from-violet-400 to-fuchsia-300 bg-clip-text text-transparent">
              into reality
            </span>
          </h1>

          <div className="mt-8 max-w-xl space-y-5 text-base leading-8 text-zinc-300">
            <p>
              TalkWraps is a Jacksonville, FL wrap studio built for commercial
              and vehicle work — fleets, full wraps, color change, decals, and
              storefront graphics printed and installed in-house.
            </p>
            <p>
              We speak English, Spanish, and Portuguese, so the brief, the
              proof, and install day stay clear. One shop. Start to finish.
            </p>
          </div>

          <div className="mt-10 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 px-4 py-3">
            <span className="flex size-11 items-center justify-center rounded-lg bg-violet-600 text-sm font-semibold text-white">
              {site.owner.initials}
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                {site.owner.name}
              </p>
              <p className="text-xs text-zinc-400">{site.owner.role}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="group relative h-[320px] overflow-hidden rounded-3xl border border-white/10 shadow-[0_0_40px_rgba(139,92,246,0.12)] sm:h-[400px]">
            <Image
              src={aboutPhoto.src}
              alt={`${aboutPhoto.title} wrap`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-5 pt-16 pb-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                Shop work
              </p>
              <p className="mt-1 text-sm text-white">{aboutPhoto.title}</p>
            </div>
          </div>

          <ContactList title="Contact" variant="rows" />
        </div>
      </PageShell>
    </div>
  );
}
