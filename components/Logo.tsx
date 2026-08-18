import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`font-sans text-[15px] font-semibold tracking-[0.18em] ${className}`}
    >
      <span className="text-white">TALK</span>
      <span className="text-accent">WRAPS</span>
    </Link>
  );
}
