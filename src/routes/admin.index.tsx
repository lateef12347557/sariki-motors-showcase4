import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllCars } from "@/lib/queries";
import { formatPrice, type Car } from "@/lib/cars";
import { Plus, Pencil, Trash2, Upload, X } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: CarsAdmin,
});

type Form = {
  slug: string; name: string; brand: string; year: number; price: number; mileage: number;
  fuel: string; type: string; transmission: string; engine: string; horsepower: number | "";
  acceleration: string; top_speed: string; color: string; interior: string; image_url: string;
  tagline: string; features: string; sort_order: number; published: boolean;
};

const empty: Form = {
  slug: "", name: "", brand: "Sariki", year: new Date().getFullYear(), price: 100000, mileage: 0,
  fuel: "Petrol", type: "GT", transmission: "", engine: "", horsepower: "",
  acceleration: "", top_speed: "", color: "", interior: "", image_url: "",
  tagline: "", features: "", sort_order: 0, published: true,
};

const carToForm = (c: Car): Form => ({
  slug: c.slug, name: c.name, brand: c.brand, year: c.year, price: c.price, mileage: c.mileage,
  fuel: c.fuel, type: c.type, transmission: c.transmission ?? "", engine: c.engine ?? "",
  horsepower: c.horsepower ?? "", acceleration: c.acceleration ?? "", top_speed: c.topSpeed ?? "",
  color: c.color ?? "", interior: c.interior ?? "", image_url: c.image, tagline: c.tagline ?? "",
  features: c.features.join(", "), sort_order: 0, published: c.published,
});

function CarsAdmin() {
  const qc = useQueryClient();
  const { data: cars = [], isLoading } = useQuery({ queryKey: ["admin", "cars"], queryFn: fetchAllCars });
  const [editing, setEditing] = useState<Car | null>(null);
  const [open, setOpen] = useState(false);

  const onDelete = async (id: string) => {
    if (!confirm("Delete this motorcar?")) return;
    const { error } = await supabase.from("cars").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); qc.invalidateQueries(); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-parchment text-xs tracking-widest uppercase">{cars.length} motorcars</p>
        <button onClick={() => { setEditing(null); setOpen(true); }} className="inline-flex items-center gap-2 bg-whiskey text-espresso px-5 py-2.5 text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow">
          <Plus className="size-4" /> Add Car
        </button>
      </div>

      {isLoading ? <p className="text-parchment">Loading…</p> : (
        <div className="overflow-x-auto glass-panel">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] tracking-[0.25em] uppercase text-parchment border-b border-whiskey/10">
                <th className="p-4">Car</th>
                <th className="p-4">Brand</th>
                <th className="p-4">Year</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((c) => (
                <tr key={c.id} className="border-b border-whiskey/5">
                  <td className="p-4 flex items-center gap-3">
                    {c.image && <img src={c.image} alt="" className="size-12 object-cover" />}
                    <div>
                      <div className="text-cream">{c.name}</div>
                      <div className="text-parchment text-xs">{c.slug}</div>
                    </div>
                  </td>
                  <td className="p-4 text-parchment">{c.brand}</td>
                  <td className="p-4 text-parchment">{c.year}</td>
                  <td className="p-4 text-whiskey tabular-nums">{formatPrice(c.price)}</td>
                  <td className="p-4">
                    <span className={`text-[10px] uppercase tracking-widest ${c.published ? "text-whiskey" : "text-parchment/60"}`}>
                      {c.published ? "Published" : "Hidden"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => { setEditing(c); setOpen(true); }} className="text-parchment hover:text-whiskey p-2"><Pencil className="size-4" /></button>
                    <button onClick={() => onDelete(c.id)} className="text-parchment hover:text-red-400 p-2"><Trash2 className="size-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {open && <CarEditor initial={editing ? carToForm(editing) : empty} editingId={editing?.id ?? null} onClose={() => setOpen(false)} onSaved={() => { setOpen(false); qc.invalidateQueries(); }} />}
    </div>
  );
}

function CarEditor({ initial, editingId, onClose, onSaved }: { initial: Form; editingId: string | null; onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState<Form>(initial);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const upload = async (file: File) => {
    setUploading(true);
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from("car-images").upload(path, file);
    if (error) { toast.error(error.message); setUploading(false); return; }
    const { data: pub } = supabase.storage.from("car-images").getPublicUrl(path);
    setF((x) => ({ ...x, image_url: pub.publicUrl }));
    setUploading(false);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    const payload = {
      slug: f.slug || f.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      name: f.name, brand: f.brand, year: f.year, price: f.price, mileage: f.mileage,
      fuel: f.fuel, type: f.type, transmission: f.transmission || null, engine: f.engine || null,
      horsepower: f.horsepower === "" ? null : Number(f.horsepower),
      acceleration: f.acceleration || null, top_speed: f.top_speed || null,
      color: f.color || null, interior: f.interior || null, image_url: f.image_url || null,
      tagline: f.tagline || null,
      features: f.features.split(",").map((s) => s.trim()).filter(Boolean),
      sort_order: f.sort_order, published: f.published,
    };
    const res = editingId
      ? await supabase.from("cars").update(payload).eq("id", editingId)
      : await supabase.from("cars").insert(payload);
    setBusy(false);
    if (res.error) toast.error(res.error.message);
    else { toast.success("Saved"); onSaved(); }
  };

  const I = (k: keyof Form, label: string, type = "text") => (
    <label className="block">
      <span className="block text-[9px] tracking-[0.25em] uppercase text-parchment mb-1.5">{label}</span>
      <input
        type={type}
        value={f[k] as string | number}
        onChange={(e) => setF({ ...f, [k]: type === "number" ? (e.target.value === "" ? "" : Number(e.target.value)) : e.target.value })}
        className="w-full bg-mahogany/60 border border-whiskey/15 px-3 py-2 text-sm text-cream focus:outline-none focus:border-whiskey"
      />
    </label>
  );

  return (
    <div className="fixed inset-0 z-50 bg-espresso/90 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-4">
      <form onSubmit={save} className="bg-espresso border border-whiskey/20 max-w-3xl w-full p-8 my-8 space-y-5">
        <div className="flex justify-between items-center">
          <h2 className="font-display text-2xl text-cream">{editingId ? "Edit motorcar" : "Add motorcar"}</h2>
          <button type="button" onClick={onClose} className="text-parchment hover:text-whiskey"><X className="size-5" /></button>
        </div>

        <div>
          <span className="block text-[9px] tracking-[0.25em] uppercase text-parchment mb-2">Image</span>
          <div className="flex items-start gap-4">
            {f.image_url && <img src={f.image_url} alt="" className="size-24 object-cover" />}
            <label className="cursor-pointer inline-flex items-center gap-2 border border-whiskey/30 px-4 py-2 text-xs uppercase tracking-widest text-cream hover:bg-whiskey hover:text-espresso">
              <Upload className="size-4" /> {uploading ? "Uploading..." : "Upload"}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) upload(file); }} />
            </label>
          </div>
          <input value={f.image_url} onChange={(e) => setF({ ...f, image_url: e.target.value })} placeholder="…or paste image URL" className="mt-2 w-full bg-mahogany/60 border border-whiskey/15 px-3 py-2 text-xs text-cream focus:outline-none focus:border-whiskey" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {I("name", "Name")}
          {I("slug", "Slug (auto if blank)")}
          {I("brand", "Brand")}
          {I("type", "Type (GT, SUV, ...)")}
          {I("year", "Year", "number")}
          {I("price", "Price (USD)", "number")}
          {I("mileage", "Mileage (km)", "number")}
          {I("fuel", "Fuel")}
          {I("engine", "Engine")}
          {I("horsepower", "Horsepower", "number")}
          {I("acceleration", "0-100 km/h")}
          {I("top_speed", "Top Speed")}
          {I("transmission", "Transmission")}
          {I("color", "Color")}
          {I("interior", "Interior")}
          {I("sort_order", "Sort order", "number")}
        </div>

        <label className="block">
          <span className="block text-[9px] tracking-[0.25em] uppercase text-parchment mb-1.5">Tagline</span>
          <input value={f.tagline} onChange={(e) => setF({ ...f, tagline: e.target.value })} className="w-full bg-mahogany/60 border border-whiskey/15 px-3 py-2 text-sm text-cream focus:outline-none focus:border-whiskey" />
        </label>

        <label className="block">
          <span className="block text-[9px] tracking-[0.25em] uppercase text-parchment mb-1.5">Features (comma-separated)</span>
          <textarea rows={2} value={f.features} onChange={(e) => setF({ ...f, features: e.target.value })} className="w-full bg-mahogany/60 border border-whiskey/15 px-3 py-2 text-sm text-cream focus:outline-none focus:border-whiskey" />
        </label>

        <label className="flex items-center gap-3 text-cream text-sm">
          <input type="checkbox" checked={f.published} onChange={(e) => setF({ ...f, published: e.target.checked })} className="accent-whiskey" />
          Published (visible on public site)
        </label>

        <div className="flex gap-3 justify-end pt-3">
          <button type="button" onClick={onClose} className="px-6 py-2.5 border border-whiskey/30 text-xs uppercase tracking-widest text-parchment">Cancel</button>
          <button type="submit" disabled={busy} className="px-6 py-2.5 bg-whiskey text-espresso text-xs uppercase tracking-widest hover:bg-whiskey-glow disabled:opacity-50">{busy ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
