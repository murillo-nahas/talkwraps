export function ServiceCard({
  index,
  title,
  summary,
  detail,
}: {
  index: string;
  title: string;
  summary: string;
  detail: string;
}) {
  return (
    <article className="group relative grid gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/3 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:bg-violet-500/8 hover:shadow-[0_12px_40px_rgba(168,85,247,0.18)] motion-reduce:hover:translate-y-0 md:grid-cols-[88px_1fr_1.2fr] md:items-start md:p-8">
      <span className="absolute inset-y-0 left-0 w-0.5 origin-center scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
      <p className="font-mono text-xs text-accent transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(199,125,255,0.8)]">
        {index}
      </p>
      <div>
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <p className="mt-2 text-sm text-zinc-400">{summary}</p>
      </div>
      <p className="text-sm leading-7 text-zinc-300">{detail}</p>
    </article>
  );
}
