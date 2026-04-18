import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import heroCar from "@/assets/hero-car.jpg";
import aboutImg from "@/assets/about-atelier.jpg";
import { formatPrice } from "@/lib/cars";
import { CarCard } from "@/components/CarCard";
import { fetchCars, fetchTestimonials } from "@/lib/queries";
import { useSettings } from "@/lib/useSettings";
import { ArrowRight, Award, Shield, Sparkles, Quote, Search } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sariki Motors — Drive Your Dream Car Today" },
      {
        name: "description",
        content:
          "Discover Sariki Motors — a bespoke atelier of exceptional automobiles. Browse our curated collection of grand tourers, electric flagships, and heritage classics.",
      },
      { property: "og:title", content: "Sariki Motors — Drive Your Dream Car Today" },
      { property: "og:description", content: "A curated collection of the world's most exceptional automobiles." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <QuickSearch />
      <Featured />
      <WhyUs />
      <Testimonials />
      <CTA />
    </>
  );
}

function Hero() {
  return (
    <header className="relative min-h-dvh flex items-center justify-center pt-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroCar}
          alt="Luxury motorcar in atelier lighting"
          width={1920}
          height={1080}
          className="w-full h-full object-cover opacity-55 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-mahogany/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-linear-to-b from-espresso/40 via-transparent to-espresso" />
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center">
        <span className="eyebrow mb-8 animate-fade-in">Drive Excellence</span>
        <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] text-cream leading-[0.95] text-balance animate-fade-up">
          Drive Your <em className="italic font-normal text-whiskey">Dream</em> Car Today
        </h1>
        <p className="text-base md:text-lg text-parchment/90 max-w-[52ch] mx-auto font-light mt-8 animate-fade-up" style={{ animationDelay: "200ms" }}>
          Automotive mastery for those who demand absolute comfort and unyielding power.
          A legacy carved in steel, leather, and time.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-12 animate-fade-up" style={{ animationDelay: "400ms" }}>
          <Link
            to="/inventory"
            className="px-10 py-4 bg-whiskey text-espresso text-xs uppercase tracking-[0.25em] font-medium hover:bg-cream transition-colors duration-300"
          >
            Browse Collection
          </Link>
          <Link
            to="/contact"
            className="px-10 py-4 border border-parchment/30 text-cream text-xs uppercase tracking-[0.25em] hover:border-whiskey hover:text-whiskey transition-colors duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-parchment/60 text-[10px] tracking-[0.4em] uppercase animate-fade-in" style={{ animationDelay: "800ms" }}>
        Scroll
      </div>
    </header>
  );
}

function QuickSearch() {
  const navigate = useNavigate();
  const { data: cars = [] } = useQuery({ queryKey: ["cars", "published"], queryFn: fetchCars, staleTime: 60_000 });
  const [brand, setBrand] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  return (
    <section className="relative z-20 -mt-20 px-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate({
            to: "/inventory",
            search: { brand, type, max: maxPrice ? Number(maxPrice) : undefined } as never,
          });
        }}
        className="max-w-5xl mx-auto glass-panel p-6 grid grid-cols-1 md:grid-cols-4 gap-4 shadow-elegant"
      >
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className="bg-mahogany/60 border border-whiskey/15 px-4 py-3 text-sm text-cream focus:outline-none focus:border-whiskey">
          <option value="">All Brands</option>
          {Array.from(new Set(cars.map((c) => c.brand))).map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className="bg-mahogany/60 border border-whiskey/15 px-4 py-3 text-sm text-cream focus:outline-none focus:border-whiskey">
          <option value="">All Types</option>
          {Array.from(new Set(cars.map((c) => c.type))).map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="bg-mahogany/60 border border-whiskey/15 px-4 py-3 text-sm text-cream focus:outline-none focus:border-whiskey">
          <option value="">Any Price</option>
          <option value="200000">Under $200k</option>
          <option value="300000">Under $300k</option>
          <option value="500000">Under $500k</option>
        </select>
        <button type="submit" className="bg-whiskey text-espresso text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow transition-colors flex items-center justify-center gap-2">
          <Search className="size-4" /> Search
        </button>
      </form>
    </section>
  );
}

function Featured() {
  const { data: cars = [] } = useQuery({ queryKey: ["cars", "published"], queryFn: fetchCars, staleTime: 60_000 });
  const featured = cars.slice(0, 3);
  return (
    <section className="relative py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <p className="eyebrow mb-4">The Vanguard</p>
          <h2 className="font-display text-4xl md:text-6xl text-cream max-w-xl leading-tight">
            Featured Motorcars
          </h2>
        </div>
        <Link
          to="/inventory"
          className="inline-flex items-center gap-3 text-whiskey text-xs uppercase tracking-[0.25em] hover:text-cream transition-colors group self-start md:self-auto"
        >
          View Entire Fleet
          <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featured.map((c) => <CarCard key={c.id} car={c} />)}
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { Icon: Award, title: "Curated by Connoisseurs", body: "Each motorcar in our collection is hand-selected by specialists with decades of automotive heritage." },
    { Icon: Shield, title: "Concierge Aftercare", body: "Lifetime servicing, bespoke detailing, and white-glove logistics, anywhere in the world." },
    { Icon: Sparkles, title: "Bespoke Commissions", body: "From paint formulations to one-off interiors, we orchestrate motorcars built precisely for you." },
  ];

  return (
    <section className="relative py-32 px-6 bg-mahogany/30 border-y border-whiskey/10">
      <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: `url(${aboutImg})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div className="absolute inset-0 bg-espresso/70" />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="eyebrow mb-4">Why Sariki</p>
          <h2 className="font-display text-4xl md:text-6xl text-cream leading-tight">
            An <em className="italic text-whiskey">unwavering</em> standard
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {items.map(({ Icon, title, body }) => (
            <div key={title} className="text-center md:text-left">
              <div className="size-14 mx-auto md:mx-0 border border-whiskey/30 flex items-center justify-center mb-6">
                <Icon className="size-6 text-whiskey" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl text-cream mb-3">{title}</h3>
              <p className="text-parchment text-sm leading-relaxed font-light">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { data: t = [] } = useQuery({ queryKey: ["testimonials"], queryFn: fetchTestimonials, staleTime: 60_000 });
  if (t.length === 0) return null;
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <p className="eyebrow text-center mb-4">Testimonials</p>
      <h2 className="font-display text-4xl md:text-5xl text-cream text-center mb-20">From our patrons</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {t.slice(0, 4).map((q) => (
          <figure key={q.id} className="glass-panel p-10 relative">
            <Quote className="size-8 text-whiskey/40 absolute top-6 right-6" />
            <blockquote className="font-display text-xl md:text-2xl text-cream italic leading-relaxed">
              "{q.quote}"
            </blockquote>
            <figcaption className="mt-8 pt-6 border-t border-whiskey/10">
              <div className="text-cream text-sm">{q.author_name}</div>
              {q.author_role && <div className="text-parchment text-xs tracking-widest uppercase mt-1">{q.author_role}</div>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  const settings = useSettings();
  return (
    <section className="px-6 pb-32">
      <div className="max-w-7xl mx-auto bg-mahogany/40 border border-whiskey/20 p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-whiskey)_0%,transparent_70%)] opacity-10" />
        <div className="relative">
          <p className="eyebrow mb-4">Begin the conversation</p>
          <h2 className="font-display text-4xl md:text-6xl text-cream max-w-2xl mx-auto leading-tight">
            Your motorcar awaits at <span className="text-whiskey italic">{settings.brand_name}</span>
          </h2>
          <p className="text-parchment text-sm mt-6 font-light">From {formatPrice(165000)}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link to="/inventory" className="px-10 py-4 bg-whiskey text-espresso text-xs uppercase tracking-[0.25em] hover:bg-cream transition-colors">
              Browse Cars
            </Link>
            <Link to="/contact" className="px-10 py-4 border border-whiskey/40 text-cream text-xs uppercase tracking-[0.25em] hover:bg-whiskey hover:text-espresso transition-colors">
              Schedule Viewing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
