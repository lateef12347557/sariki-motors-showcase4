import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchCars } from "@/lib/queries";
import { CarCard } from "@/components/CarCard";
import { useWishlist } from "@/lib/wishlist";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — Sariki Motors" },
      { name: "description", content: "Your saved motorcars at Sariki Motors." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { ids } = useWishlist();
  const { data: allCars = [] } = useQuery({ queryKey: ["cars", "published"], queryFn: fetchCars, staleTime: 60_000 });
  const cars = allCars.filter((c) => ids.includes(c.id));

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Saved for you</p>
          <h1 className="font-display text-5xl md:text-7xl text-cream">Your wishlist</h1>
        </div>

        {cars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        ) : (
          <div className="glass-panel p-16 text-center max-w-2xl mx-auto">
            <Heart className="size-12 text-whiskey/40 mx-auto mb-6" strokeWidth={1.2} />
            <h2 className="font-display text-3xl text-cream mb-4">Nothing saved yet</h2>
            <p className="text-parchment mb-8 font-light">Save motorcars from the collection to revisit them here.</p>
            <Link to="/inventory" className="inline-flex px-8 py-3 bg-whiskey text-espresso text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow transition-colors">
              Browse Collection
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
