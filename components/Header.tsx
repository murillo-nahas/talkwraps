import { Logo } from "@/components/Logo";
import { SiteNav } from "@/components/SiteNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-background/70 backdrop-blur-xl">
      <SiteNav>
        <Logo />
      </SiteNav>
    </header>
  );
}
