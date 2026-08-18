export function GlowOrb({ className }: { className?: string }) {
  return (
    <div
      className={`glow-orb pointer-events-none absolute rounded-full${className ? ` ${className}` : ""}`}
    />
  );
}
