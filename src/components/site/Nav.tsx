import { Search, Sun, LayoutGrid, Menu } from "lucide-react";
import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background/70 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between py-6 md:py-8">
        <a href="/" className="flex items-center gap-3">
          <span className="font-display text-2xl font-black tracking-tighter text-foreground">
            RESONANCE<span className="text-brand">.</span>
          </span>
        </a>
        <div className="flex items-center gap-3">
          <button
            aria-label="Search"
            className="hidden h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/5 backdrop-blur-md transition hover:border-brand hover:text-brand sm:grid"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            aria-label="Theme"
            className="hidden h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/5 backdrop-blur-md transition hover:border-brand hover:text-brand sm:grid"
          >
            <Sun className="h-5 w-5" />
          </button>
          <button
            aria-label="Grid"
            className="hidden h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/5 backdrop-blur-md transition hover:border-brand hover:text-brand sm:grid"
          >
            <LayoutGrid className="h-5 w-5" />
          </button>
          <button
            aria-label="Menu"
            className="flex items-center gap-2 rounded-[12px] border border-white/10 bg-white/5 px-6 py-2.5 font-display text-sm font-semibold backdrop-blur-md transition hover:border-brand hover:text-brand"
          >
            <span className="uppercase tracking-wider">Menu</span>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
