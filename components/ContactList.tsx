import { contacts } from "@/lib/site";

export function ContactList({
  title,
  variant,
}: {
  title: string;
  variant: "rows" | "stack";
}) {
  return (
    <aside className="rounded-3xl border border-white/10 bg-white/3 p-6 sm:p-8">
      <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
        {title}
      </p>
      <ul className={variant === "rows" ? "mt-5" : "mt-6 space-y-5"}>
        {contacts.map((item) => (
          <li
            key={item.label}
            className={
              variant === "rows"
                ? "flex items-center justify-between gap-4 border-b border-white/8 py-3 last:border-b-0 last:pb-0"
                : undefined
            }
          >
            <span
              className={
                variant === "rows"
                  ? "text-sm text-zinc-500"
                  : "text-xs tracking-wide text-zinc-500 uppercase"
              }
            >
              {item.label}
            </span>
            {"href" in item && item.href ? (
              <a
                href={item.href}
                className={
                  variant === "rows"
                    ? "text-sm text-white hover:text-accent"
                    : "mt-1 block text-sm text-white hover:text-accent"
                }
                {...(item.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {item.value}
              </a>
            ) : (
              <span
                className={
                  variant === "rows"
                    ? "text-sm text-white"
                    : "mt-1 block text-sm text-white"
                }
              >
                {item.value}
              </span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}
