import { supabase } from "@/integrations/supabase/client";
import { mapCar, type Car } from "@/lib/cars";

export type SiteSettings = {
  brand_name: string;
  tagline: string;
  phone: string;
  email: string;
  whatsapp_number: string;
  address_line1: string;
  address_line2: string;
};

const normalizeSettings = (d: Record<string, unknown> | null): SiteSettings => ({
  ...DEFAULT_SETTINGS,
  ...(d
    ? {
        brand_name: (d.brand_name as string) || DEFAULT_SETTINGS.brand_name,
        tagline: (d.tagline as string) || DEFAULT_SETTINGS.tagline,
        phone: (d.phone as string) || DEFAULT_SETTINGS.phone,
        email: (d.email as string) || DEFAULT_SETTINGS.email,
        whatsapp_number: (d.whatsapp_number as string) || DEFAULT_SETTINGS.whatsapp_number,
        address_line1: (d.address_line1 as string) || DEFAULT_SETTINGS.address_line1,
        address_line2: (d.address_line2 as string) || DEFAULT_SETTINGS.address_line2,
      }
    : {}),
});

export type Testimonial = {
  id: string;
  author_name: string;
  author_role: string | null;
  quote: string;
  rating: number;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  brand_name: "Sariki Motors",
  tagline: "Drive Excellence",
  phone: "+1 (555) 123-4567",
  email: "concierge@sariki.com",
  whatsapp_number: "15551234567",
  address_line1: "14 Crescent Avenue",
  address_line2: "Mayfair, London W1K 3AA",
};

export async function fetchCars(): Promise<Car[]> {
  const { data, error } = await supabase
    .from("cars")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []).map(mapCar);
}

export async function fetchAllCars(): Promise<Car[]> {
  const { data, error } = await supabase.from("cars").select("*").order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []).map(mapCar);
}

export async function fetchCarBySlug(slug: string): Promise<Car | null> {
  const { data, error } = await supabase.from("cars").select("*").eq("slug", slug).maybeSingle();
  if (error) throw error;
  return data ? mapCar(data) : null;
}

export async function fetchSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error) throw error;
  return normalizeSettings(data as Record<string, unknown> | null);
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from("testimonials")
    .select("id, author_name, author_role, quote, rating")
    .eq("published", true)
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return data ?? [];
}
