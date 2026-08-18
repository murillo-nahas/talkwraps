import { ButtonLink } from "@/components/Button";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell as="section" className="py-24">
      <p className="font-mono text-[11px] tracking-[0.28em] text-accent uppercase">
        404
      </p>
      <h1 className="mt-4 text-4xl font-semibold text-white">
        This panel is not wrapped yet.
      </h1>
      <p className="mt-4 max-w-md text-zinc-400">
        That page does not exist. Head back to the shop floor.
      </p>
      <ButtonLink href="/" variant="ghost" className="mt-8">
        Back home
      </ButtonLink>
    </PageShell>
  );
}
