import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useCompare } from "@/lib/wishlist";
import { fetchCars } from "@/lib/queries";
import { X, GitCompareArrows } from "lucide-react";

export function CompareBar() {
  const cmp = useCompare();
  const { data: allCars = [] } = useQuery({ queryKey: ["cars", "published"], queryFn: fetchCars, staleTime: 60_000 });
  if (cmp.ids.length === 0) return null;
  const cars = cmp.ids.map((id) => allCars.find((c) => c.id === id)).filter(Boolean) as typeof allCars;

  return (
    <div className="fixed bottom-6 left-6 right-24 sm:right-32 z-40 glass-panel p-4 flex items-center gap-4 animate-fade-up max-w-2xl">
      <GitCompareArrows className="size-5 text-whiskey shrink-0" />
      <div className="flex gap-2 flex-1 overflow-x-auto">
        {cars.map((car) => (
          <div key={car.id} className="flex items-center gap-2 bg-mahogany/60 px-3 py-1.5 shrink-0">
            <span className="text-xs text-cream truncate max-w-[120px]">{car.name}</span>
            <button onClick={() => cmp.remove(car.id)} aria-label="Remove" className="text-parchment hover:text-whiskey">
              <X className="size-3" />
            </button>
          </div>
        ))}
      </div>
      <Link
        to="/compare"
        className="hidden sm:inline-flex bg-whiskey text-espresso px-4 py-2 text-[10px] tracking-[0.25em] uppercase shrink-0 hover:bg-whiskey-glow"
      >
        Compare ({cars.length})
      </Link>
    </div>
  );
}
