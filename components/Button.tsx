import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const variants = {
  quote:
    "inline-flex cursor-pointer items-center gap-2 rounded-full bg-linear-to-r from-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-medium text-white shadow-[0_0_28px_rgba(168,85,247,0.45)] transition hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_10px_28px_rgba(168,85,247,0.35),0_0_42px_rgba(232,121,249,0.55)] motion-reduce:hover:translate-y-0",
  ghost:
    "inline-flex cursor-pointer items-center rounded-full border border-white/20 px-6 py-3 text-sm text-white transition hover:border-accent hover:bg-violet-500/20 hover:text-violet-100 hover:shadow-[0_0_24px_rgba(168,85,247,0.4)]",
} as const;

type Variant = keyof typeof variants;

function cx(variant: Variant, className?: string) {
  return className ? `${variants[variant]} ${className}` : variants[variant];
}

export function Button({
  variant = "quote",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button className={cx(variant, className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "quote",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={cx(variant, className)}>
      {children}
    </Link>
  );
}
