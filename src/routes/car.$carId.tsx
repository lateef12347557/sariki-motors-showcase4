import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { formatPrice, formatMileage, whatsappLink } from "@/lib/cars";
import { fetchCarBySlug, fetchCars } from "@/lib/queries";
import { useSettings } from "@/lib/useSettings";
import { useWishlist, useCompare } from "@/lib/wishlist";
import { Heart, GitCompareArrows, ChevronLeft, ChevronRight, ArrowLeft, MessageCircle, Calendar } from "lucide-react";

export const Route = createFileRoute("/car/$carId")({
  loader: async ({ params }) => {
    const car = await fetchCarBySlug(params.carId);
    if (!car) throw notFound();
    return { car };
  },
  head: ({ loaderData }) => {
    const car = loaderData?.car;
    return {
      meta: [
        { title: car ? `${car.name} — Sariki Motors` : "Sariki Motors" },
        { name: "description", content: car ? `${car.name} ${car.year}. ${car.tagline ?? ""} ${formatPrice(car.price)}.` : "" },
        { property: "og:title", content: car ? `${car.name} — Sariki Motors` : "" },
        { property: "og:description", content: car?.tagline ?? "" },
        { property: "og:image", content: car?.image ?? "" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: car?.image ?? "" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="pt-40 px-6 text-center min-h-screen">
      <p className="eyebrow mb-4">Not in our atelier</p>
      <h1 className="font-display text-5xl text-cream mb-6">Motorcar unavailable</h1>
      <Link to="/inventory" className="text-whiskey hover:text-cream text-xs tracking-[0.25em] uppercase">
        ← Return to Collection
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="pt-40 px-6 text-center min-h-screen">
      <h1 className="font-display text-3xl text-cream mb-4">Something went wrong</h1>
      <p className="text-parchment text-sm">{error.message}</p>
    </div>
  ),
  component: CarDetailPage,
});

function CarDetailPage() {
  const { car } = Route.useLoaderData();
  const settings = useSettings();
  const wish = useWishlist();
  const cmp = useCompare();
  const liked = wish.has(car.id);
  const compared = cmp.has(car.id);

  const { data: others = [] } = useQuery({ queryKey: ["cars", "published"], queryFn: fetchCars, staleTime: 60_000 });
  const gallery = [car.image, ...others.filter((c) => c.id !== car.id).slice(0, 3).map((c) => c.image)].filter(Boolean);
  const [idx, setIdx] = useState(0);

  return (
    <div className="pt-24">
      <section className="relative bg-mahogany/40">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-espresso">
          <img
            key={idx}
            src={gallery[idx]}
            alt={car.name}
            className="w-full h-full object-cover animate-fade-in"
            width={1920}
            height={900}
          />
          <div className="absolute inset-0 bg-linear-to-t from-espresso via-transparent to-transparent" />

          <button
            onClick={() => setIdx((idx - 1 + gallery.length) % gallery.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 size-12 bg-espresso/70 backdrop-blur-md text-cream hover:bg-whiskey hover:text-espresso transition-colors flex items-center justify-center"
            aria-label="Previous"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={() => setIdx((idx + 1) % gallery.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 size-12 bg-espresso/70 backdrop-blur-md text-cream hover:bg-whiskey hover:text-espresso transition-colors flex items-center justify-center"
            aria-label="Next"
          >
            <ChevronRight className="size-5" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1 transition-all ${i === idx ? "w-12 bg-whiskey" : "w-6 bg-cream/40"}`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <Link to="/inventory" className="inline-flex items-center gap-2 text-parchment hover:text-whiskey text-xs tracking-[0.25em] uppercase mb-8">
            <ArrowLeft className="size-3" /> Back to Collection
          </Link>
          <p className="eyebrow mb-4">{car.brand} · {car.year}</p>
          <h1 className="font-display text-4xl md:text-6xl text-cream leading-tight mb-4">{car.name}</h1>
          {car.tagline && <p className="font-display italic text-2xl text-whiskey mb-12">"{car.tagline}"</p>}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-whiskey/10 border border-whiskey/10">
            {[
              ["Engine", car.engine],
              ["Horsepower", car.horsepower ? `${car.horsepower} HP` : null],
              ["Acceleration", car.acceleration],
              ["Top Speed", car.topSpeed],
              ["Transmission", car.transmission],
              ["Fuel", car.fuel],
              ["Mileage", formatMileage(car.mileage)],
              ["Exterior", car.color],
              ["Interior", car.interior],
            ].filter(([, v]) => !!v).map(([label, value]) => (
              <div key={label} className="bg-espresso p-6">
                <div className="text-[9px] tracking-[0.3em] uppercase text-parchment mb-2">{label}</div>
                <div className="text-cream text-sm">{value}</div>
              </div>
            ))}
          </div>

          {car.features.length > 0 && (
            <>
              <h3 className="font-display text-2xl text-cream mt-16 mb-6">Notable Appointments</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {car.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-parchment">
                    <span className="size-1.5 bg-whiskey rotate-45" />
                    {f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="lg:sticky lg:top-32 self-start glass-panel p-8 space-y-6">
          <div>
            <p className="eyebrow mb-2">Asking Price</p>
            <div className="font-display text-5xl text-whiskey tabular-nums">{formatPrice(car.price)}</div>
            <p className="text-xs text-parchment mt-2">Inclusive of concierge delivery</p>
          </div>

          <div className="hairline" />

          <a
            href={whatsappLink(`Hello ${settings.brand_name}, I'd like to purchase the ${car.name} (${formatPrice(car.price)}).`, settings.whatsapp_number)}
            target="_blank" rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 bg-whiskey text-espresso py-4 text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow transition-colors"
          >
            <MessageCircle className="size-4" /> Buy via WhatsApp
          </a>
          <Link
            to="/contact"
            search={{ subject: `Inspection request: ${car.name}` } as never}
            className="w-full flex items-center justify-center gap-3 border border-whiskey/40 text-cream py-4 text-xs uppercase tracking-[0.25em] hover:bg-whiskey hover:text-espresso transition-colors"
          >
            <Calendar className="size-4" /> Book Inspection
          </Link>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => wish.toggle(car.id)}
              className={`flex items-center justify-center gap-2 py-3 border text-[10px] tracking-[0.2em] uppercase transition-colors ${
                liked ? "bg-whiskey text-espresso border-whiskey" : "border-whiskey/30 text-parchment hover:text-whiskey"
              }`}
            >
              <Heart className="size-3" fill={liked ? "currentColor" : "none"} />
              {liked ? "Saved" : "Save"}
            </button>
            <button
              onClick={() => cmp.toggle(car.id)}
              className={`flex items-center justify-center gap-2 py-3 border text-[10px] tracking-[0.2em] uppercase transition-colors ${
                compared ? "bg-whiskey text-espresso border-whiskey" : "border-whiskey/30 text-parchment hover:text-whiskey"
              }`}
            >
              <GitCompareArrows className="size-3" />
              {compared ? "Comparing" : "Compare"}
            </button>
          </div>
        </aside>
      </section>
    </div>
  );
}
