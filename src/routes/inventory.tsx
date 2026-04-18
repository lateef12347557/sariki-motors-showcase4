import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCars } from "@/lib/queries";
import { CarCard } from "@/components/CarCard";
import { Search, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "Collection — Sariki Motors" },
      { name: "description", content: "Browse our curated collection of luxury motorcars: grand tourers, electric flagships, heritage classics, and bespoke commissions." },
      { property: "og:title", content: "Collection — Sariki Motors" },
      { property: "og:description", content: "Browse our curated collection of luxury motorcars." },
    ],
  }),
  component: InventoryPage,
});

function InventoryPage() {
  const { data: cars = [], isLoading } = useQuery({ queryKey: ["cars", "published"], queryFn: fetchCars, staleTime: 60_000 });
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("");
  const [type, setType] = useState("");
  const [fuel, setFuel] = useState("");
  const [maxPrice, setMaxPrice] = useState(500000);

  const brands = useMemo(() => Array.from(new Set(cars.map((c) => c.brand))), [cars]);
  const types = useMemo(() => Array.from(new Set(cars.map((c) => c.type))), [cars]);
  const fuels = useMemo(() => Array.from(new Set(cars.map((c) => c.fuel))), [cars]);

  const filtered = cars.filter((c) => {
    if (q && !`${c.name} ${c.brand} ${c.color ?? ""}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (brand && c.brand !== brand) return false;
    if (type && c.type !== type) return false;
    if (fuel && c.fuel !== fuel) return false;
    if (c.price > maxPrice) return false;
    return true;
  });

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">The Collection</p>
          <h1 className="font-display text-5xl md:text-7xl text-cream">Every motorcar, a manifesto</h1>
        </div>

        <div className="glass-panel p-6 mb-12 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-4 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-parchment" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, color..."
              className="w-full bg-mahogany/60 border border-whiskey/15 pl-11 pr-4 py-3 text-sm text-cream placeholder:text-parchment/60 focus:outline-none focus:border-whiskey"
            />
          </div>
          <Select label="Brand" value={brand} onChange={setBrand} options={brands} className="md:col-span-2" />
          <Select label="Type" value={type} onChange={setType} options={types} className="md:col-span-2" />
          <Select label="Fuel" value={fuel} onChange={setFuel} options={fuels} className="md:col-span-2" />
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="text-[9px] tracking-[0.25em] uppercase text-parchment flex items-center gap-1">
              <SlidersHorizontal className="size-3" /> Max ${(maxPrice / 1000).toFixed(0)}k
            </label>
            <input
              type="range"
              min={100000}
              max={500000}
              step={10000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-whiskey"
            />
          </div>
        </div>

        <p className="text-parchment text-xs tracking-[0.25em] uppercase mb-8">
          {isLoading ? "Loading..." : `Showing ${filtered.length} of ${cars.length} motorcars`}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        ) : !isLoading && (
          <div className="text-center py-24 text-parchment">
            <p className="font-display text-3xl text-cream mb-4">No motorcars match your filters</p>
            <p className="text-sm">Refine your search to discover more from our collection.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Select({
  label, value, onChange, options, className = "",
}: { label: string; value: string; onChange: (v: string) => void; options: string[]; className?: string }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="text-[9px] tracking-[0.25em] uppercase text-parchment">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-mahogany/60 border border-whiskey/15 px-3 py-2.5 text-sm text-cream focus:outline-none focus:border-whiskey"
      >
        <option value="">All</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
