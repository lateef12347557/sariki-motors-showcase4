import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { useSettings } from "@/lib/useSettings";

export function SiteFooter() {
  const s = useSettings();
  const brandShort = s.brand_name.split(" ")[0]?.toUpperCase() ?? "SARIKI";

  return (
    <footer className="bg-espresso border-t border-whiskey/10 mt-32">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="font-display text-3xl tracking-[0.2em] text-cream font-semibold">
            {brandShort}
          </div>
          <p className="eyebrow mt-2">{s.tagline}</p>
          <p className="text-parchment mt-6 max-w-md text-sm leading-relaxed font-light">
            {s.brand_name} curates the world's most exceptional automobiles for clients who
            understand that a motorcar is more than transport — it is legacy in motion.
          </p>
          <div className="flex gap-4 mt-8">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="size-10 border border-whiskey/20 flex items-center justify-center text-parchment hover:text-whiskey hover:border-whiskey/60 transition-colors"
                aria-label="Social"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="eyebrow mb-6">Navigate</h4>
          <ul className="space-y-3 text-sm text-parchment">
            <li><Link to="/" className="hover:text-whiskey transition-colors">Home</Link></li>
            <li><Link to="/inventory" className="hover:text-whiskey transition-colors">Collection</Link></li>
            <li><Link to="/about" className="hover:text-whiskey transition-colors">Heritage</Link></li>
            <li><Link to="/contact" className="hover:text-whiskey transition-colors">Contact</Link></li>
            <li><Link to="/wishlist" className="hover:text-whiskey transition-colors">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-6">Atelier</h4>
          <ul className="space-y-3 text-sm text-parchment font-light">
            <li>{s.address_line1}</li>
            <li>{s.address_line2}</li>
            <li className="pt-3"><a href={`tel:${s.phone.replace(/\s/g, "")}`} className="hover:text-whiskey">{s.phone}</a></li>
            <li><a href={`mailto:${s.email}`} className="hover:text-whiskey">{s.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-whiskey/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.25em] uppercase text-parchment/60">
          <span>© {new Date().getFullYear()} {s.brand_name}. All rights reserved.</span>
          <span>By appointment only.</span>
        </div>
      </div>
    </footer>
  );
}
