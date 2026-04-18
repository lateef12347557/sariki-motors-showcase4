import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useSettings } from "@/lib/useSettings";
import { useAuth } from "@/lib/useAuth";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/inventory", label: "Collection" },
  { to: "/about", label: "Heritage" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const s = useSettings();
  const { isAdmin } = useAuth();
  const brandShort = s.brand_name.split(" ")[0]?.toUpperCase() ?? "SARIKI";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-espresso/80 backdrop-blur-xl border-b border-whiskey/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-display text-xl md:text-2xl tracking-[0.2em] font-semibold text-cream">
            {brandShort}
          </span>
          <span className="text-[9px] tracking-[0.4em] text-whiskey uppercase mt-1">
            {s.tagline}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10 text-xs tracking-[0.25em] uppercase text-parchment">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeProps={{ className: "text-whiskey" }}
              activeOptions={{ exact: n.to === "/" }}
              className="hover:text-whiskey transition-colors duration-300"
            >
              {n.label}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" className="text-whiskey hover:text-cream transition-colors">
              Admin
            </Link>
          )}
        </div>

        <Link
          to="/contact"
          className="hidden md:inline-flex items-center justify-center px-6 py-3 border border-whiskey/40 text-[10px] uppercase tracking-[0.25em] text-cream hover:bg-whiskey hover:text-espresso transition-all duration-300"
        >
          Private Viewing
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-cream p-2"
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-espresso/95 backdrop-blur-xl border-t border-whiskey/10 animate-fade-in">
          <div className="flex flex-col px-6 py-8 gap-6">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-cream text-sm tracking-[0.25em] uppercase hover:text-whiskey"
              >
                {n.label}
              </Link>
            ))}
            {isAdmin && (
              <Link to="/admin" onClick={() => setOpen(false)} className="text-whiskey text-sm tracking-[0.25em] uppercase">
                Admin
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
