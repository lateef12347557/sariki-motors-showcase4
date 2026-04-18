import { Link } from "@tanstack/react-router";
import { Heart, GitCompareArrows } from "lucide-react";
import type { Car } from "@/lib/cars";
import { formatPrice, formatMileage } from "@/lib/cars";
import { useWishlist, useCompare } from "@/lib/wishlist";

export function CarCard({ car }: { car: Car }) {
  const wish = useWishlist();
  const cmp = useCompare();
  const liked = wish.has(car.id);
  const compared = cmp.has(car.id);

  return (
    <article className="group relative glass-panel p-4 transition-all duration-500 hover:border-whiskey/40 flex flex-col animate-fade-up">
      <Link
        to="/car/$carId"
        params={{ carId: car.slug }}
        className="bg-espresso w-full aspect-[4/3] overflow-hidden relative block"
      >
        <div className="absolute inset-0 ring-1 ring-inset ring-black/20 z-10" />
        <img
          src={car.image}
          alt={car.name}
          loading="lazy"
          width={1024}
          height={768}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        <div className="absolute top-3 left-3 z-20 flex gap-2">
          <span className="bg-espresso/80 backdrop-blur-md text-whiskey text-[9px] tracking-[0.25em] uppercase px-2 py-1">
            {car.year}
          </span>
        </div>
      </Link>

      <div className="absolute top-7 right-7 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => wish.toggle(car.id)}
          className={`size-9 backdrop-blur-md flex items-center justify-center transition-colors ${
            liked ? "bg-whiskey text-espresso" : "bg-espresso/70 text-cream hover:text-whiskey"
          }`}
          aria-label="Save to wishlist"
        >
          <Heart className="size-4" fill={liked ? "currentColor" : "none"} />
        </button>
        <button
          onClick={() => cmp.toggle(car.id)}
          className={`size-9 backdrop-blur-md flex items-center justify-center transition-colors ${
            compared ? "bg-whiskey text-espresso" : "bg-espresso/70 text-cream hover:text-whiskey"
          }`}
          aria-label="Compare"
        >
          <GitCompareArrows className="size-4" />
        </button>
      </div>

      <div className="flex flex-col grow pt-6">
        <p className="text-[9px] tracking-[0.3em] uppercase text-parchment mb-2">{car.brand}</p>
        <div className="flex justify-between items-start mb-2 gap-3">
          <h3 className="font-display text-xl text-cream leading-tight">{car.name}</h3>
          <span className="text-whiskey tabular-nums tracking-wider whitespace-nowrap">
            {formatPrice(car.price)}
          </span>
        </div>
        <p className="text-parchment text-sm font-light mb-6">
          {[car.color, car.interior].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-auto flex justify-between items-center pt-6 border-t border-whiskey/10 text-[10px] tracking-[0.2em] uppercase text-parchment">
          <span>{(car.engine ?? "").split(" ").slice(0, 2).join(" ")}</span>
          <span>{car.horsepower ?? "—"} HP</span>
          <span>{formatMileage(car.mileage)}</span>
        </div>
      </div>
    </article>
  );
}
