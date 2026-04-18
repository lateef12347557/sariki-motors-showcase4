import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { formatPrice, formatMileage, type Car } from "@/lib/cars";
import { fetchCars } from "@/lib/queries";
import { useCompare } from "@/lib/wishlist";
import { GitCompareArrows, X } from "lucide-react";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare — Sariki Motors" },
      { name: "description", content: "Compare motorcars side by side at Sariki Motors." },
    ],
  }),
  component: ComparePage,
});

const ROWS: [string, (c: Car) => string | number][] = [
  ["Year", (c) => c.year],
  ["Price", (c) => formatPrice(c.price)],
  ["Engine", (c) => c.engine ?? "—"],
  ["Horsepower", (c) => c.horsepower ? `${c.horsepower} HP` : "—"],
  ["0-100 km/h", (c) => c.acceleration ?? "—"],
  ["Top Speed", (c) => c.topSpeed ?? "—"],
  ["Transmission", (c) => c.transmission ?? "—"],
  ["Fuel", (c) => c.fuel],
  ["Mileage", (c) => formatMileage(c.mileage)],
  ["Color", (c) => c.color ?? "—"],
  ["Interior", (c) => c.interior ?? "—"],
];

function ComparePage() {
  const cmp = useCompare();
  const { data: allCars = [] } = useQuery({ queryKey: ["cars", "published"], queryFn: fetchCars, staleTime: 60_000 });
  const cars = cmp.ids.map((id) => allCars.find((c) => c.id === id)).filter(Boolean) as Car[];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="eyebrow mb-4">Side by side</p>
          <h1 className="font-display text-5xl md:text-7xl text-cream">Comparison</h1>
        </div>

        {cars.length === 0 ? (
          <div className="glass-panel p-16 text-center max-w-2xl mx-auto">
            <GitCompareArrows className="size-12 text-whiskey/40 mx-auto mb-6" strokeWidth={1.2} />
            <h2 className="font-display text-3xl text-cream mb-4">No motorcars to compare</h2>
            <p className="text-parchment mb-8 font-light">Add up to three motorcars to see them side by side.</p>
            <Link to="/inventory" className="inline-flex px-8 py-3 bg-whiskey text-espresso text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow transition-colors">
              Browse Collection
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-4 w-32"></th>
                  {cars.map((c) => (
                    <th key={c.id} className="p-4 align-top">
                      <div className="glass-panel p-4 relative">
                        <button onClick={() => cmp.remove(c.id)} className="absolute top-2 right-2 text-parchment hover:text-whiskey" aria-label="Remove">
                          <X className="size-4" />
                        </button>
                        <Link to="/car/$carId" params={{ carId: c.slug }}>
                          <img src={c.image} alt={c.name} loading="lazy" width={400} height={300} className="w-full aspect-[4/3] object-cover mb-4" />
                          <h3 className="font-display text-lg text-cream">{c.name}</h3>
                          <p className="text-xs text-parchment mt-1">{c.brand}</p>
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, fn]) => (
                  <tr key={label} className="border-b border-whiskey/10">
                    <td className="p-4 text-[10px] tracking-[0.25em] uppercase text-parchment">{label}</td>
                    {cars.map((c) => (
                      <td key={c.id} className="p-4 text-cream text-sm">{fn(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
