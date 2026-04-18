// DB-driven car types and helpers. Static CARS array removed — data now lives in Supabase.
export type Car = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  type: string;
  transmission: string | null;
  engine: string | null;
  horsepower: number | null;
  acceleration: string | null;
  topSpeed: string | null;
  color: string | null;
  interior: string | null;
  image: string;
  tagline: string | null;
  features: string[];
  published: boolean;
};

type DbCar = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  year: number;
  price: number | string;
  mileage: number;
  fuel: string;
  type: string;
  transmission: string | null;
  engine: string | null;
  horsepower: number | null;
  acceleration: string | null;
  top_speed: string | null;
  color: string | null;
  interior: string | null;
  image_url: string | null;
  tagline: string | null;
  features: string[] | null;
  published: boolean;
};

export const mapCar = (r: DbCar): Car => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  brand: r.brand,
  year: r.year,
  price: Number(r.price),
  mileage: r.mileage,
  fuel: r.fuel,
  type: r.type,
  transmission: r.transmission,
  engine: r.engine,
  horsepower: r.horsepower,
  acceleration: r.acceleration,
  topSpeed: r.top_speed,
  color: r.color,
  interior: r.interior,
  image: r.image_url ?? "",
  tagline: r.tagline,
  features: r.features ?? [],
  published: r.published,
});

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const formatMileage = (n: number) =>
  new Intl.NumberFormat("en-US").format(n) + " km";

export const whatsappLink = (msg: string, number: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
