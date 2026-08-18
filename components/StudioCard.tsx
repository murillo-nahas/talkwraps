import { GlowOrb } from "@/components/GlowOrb";
import { studioProcess, studioTags } from "@/lib/site";

export function StudioCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel/80 shadow-[0_0_80px_rgba(139,92,246,0.18)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(199,125,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(199,125,255,0.07)_1px,transparent_1px)] bg-size-[28px_28px] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_72%,transparent)]" />
      <GlowOrb className="top-1/3 right-0 h-64 w-64 bg-violet-600/30" />

      <p className="relative px-6 pt-6 font-mono text-[11px] tracking-[0.28em] text-accent uppercase">
        Full service wrap studio
      </p>

      <div className="relative mx-auto aspect-square w-full max-w-md">
        <WireSphere />
      </div>

      <div className="relative space-y-5 px-6 pb-7">
        <div className="flex flex-wrap gap-2">
          {studioTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/12 bg-white/4 px-3 py-1 text-xs text-zinc-200"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
          {studioProcess}
        </p>
      </div>
    </div>
  );
}

function WireSphere() {
  return (
    <svg viewBox="0 0 320 300" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="sphere-glow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#c77dff" stopOpacity="0.35" />
          <stop offset="70%" stopColor="#7c3aed" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="floor" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#c77dff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#c77dff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="248" rx="118" ry="14" fill="url(#floor)" />
      {[-90, -60, -30, 0, 30, 60, 90].map((x) => (
        <line
          key={x}
          x1={160 + x}
          y1="248"
          x2={160 + x * 1.55}
          y2="292"
          stroke="#c77dff"
          strokeOpacity="0.18"
        />
      ))}
      <line x1="40" y1="262" x2="280" y2="262" stroke="#c77dff" strokeOpacity="0.12" />
      <line x1="20" y1="278" x2="300" y2="278" stroke="#c77dff" strokeOpacity="0.1" />

      <circle cx="160" cy="150" r="108" fill="url(#sphere-glow)" />

      <g className="sphere-spin" stroke="#d8b4fe" fill="none">
        <circle cx="160" cy="150" r="86" strokeOpacity="0.85" />
        <ellipse cx="160" cy="150" rx="86" ry="28" strokeOpacity="0.55" />
        <ellipse cx="160" cy="150" rx="86" ry="52" strokeOpacity="0.45" />
        <ellipse cx="160" cy="150" rx="28" ry="86" strokeOpacity="0.55" />
        <ellipse cx="160" cy="150" rx="52" ry="86" strokeOpacity="0.4" />
        <ellipse cx="160" cy="150" rx="72" ry="86" strokeOpacity="0.28" />
        <path
          d="M160 64 C210 90 230 130 230 150 C230 190 190 230 160 236 C130 230 90 190 90 150 C90 110 120 80 160 64"
          strokeOpacity="0.35"
        />
        <path
          d="M96 96 L160 64 L224 96 L246 150 L224 204 L160 236 L96 204 L74 150 Z"
          strokeOpacity="0.22"
        />
      </g>
    </svg>
  );
}
