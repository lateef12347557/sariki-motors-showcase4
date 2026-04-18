import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Trash2 } from "lucide-react";

type T = { id: string; author_name: string; author_role: string | null; quote: string; rating: number; sort_order: number; published: boolean };

export const Route = createFileRoute("/admin/testimonials")({ component: TestimonialsAdmin });

const fetchAll = async (): Promise<T[]> => {
  const { data, error } = await supabase.from("testimonials").select("*").order("sort_order");
  if (error) throw error;
  return (data ?? []) as T[];
};

function TestimonialsAdmin() {
  const qc = useQueryClient();
  const { data: items = [] } = useQuery({ queryKey: ["admin", "testimonials"], queryFn: fetchAll });
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ author_name: "", author_role: "", quote: "", rating: 5 });

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("testimonials").insert({
      author_name: form.author_name, author_role: form.author_role || null,
      quote: form.quote, rating: form.rating,
    });
    if (error) toast.error(error.message);
    else { toast.success("Added"); setForm({ author_name: "", author_role: "", quote: "", rating: 5 }); setAdding(false); qc.invalidateQueries(); }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); qc.invalidateQueries(); }
  };

  const togglePub = async (t: T) => {
    const { error } = await supabase.from("testimonials").update({ published: !t.published }).eq("id", t.id);
    if (error) toast.error(error.message); else qc.invalidateQueries();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-parchment text-xs tracking-widest uppercase">{items.length} testimonials</p>
        <button onClick={() => setAdding(!adding)} className="inline-flex items-center gap-2 bg-whiskey text-espresso px-5 py-2.5 text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow">
          <Plus className="size-4" /> Add
        </button>
      </div>

      {adding && (
        <form onSubmit={add} className="glass-panel p-6 space-y-4">
          <input required placeholder="Author name" value={form.author_name} onChange={(e) => setForm({ ...form, author_name: e.target.value })} className="w-full bg-mahogany/60 border border-whiskey/15 px-4 py-2.5 text-sm text-cream focus:outline-none focus:border-whiskey" />
          <input placeholder="Role / location" value={form.author_role} onChange={(e) => setForm({ ...form, author_role: e.target.value })} className="w-full bg-mahogany/60 border border-whiskey/15 px-4 py-2.5 text-sm text-cream focus:outline-none focus:border-whiskey" />
          <textarea required rows={3} placeholder="Quote" value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} className="w-full bg-mahogany/60 border border-whiskey/15 px-4 py-2.5 text-sm text-cream focus:outline-none focus:border-whiskey" />
          <button type="submit" className="bg-whiskey text-espresso px-6 py-2.5 text-xs uppercase tracking-widest">Save</button>
        </form>
      )}

      <div className="grid gap-4">
        {items.map((t) => (
          <div key={t.id} className="glass-panel p-6 flex justify-between gap-6">
            <div className="flex-1">
              <p className="text-cream italic">"{t.quote}"</p>
              <p className="text-whiskey text-xs mt-3">{t.author_name}{t.author_role && ` · ${t.author_role}`}</p>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <button onClick={() => togglePub(t)} className={`text-[10px] uppercase tracking-widest px-3 py-1 border ${t.published ? "border-whiskey text-whiskey" : "border-parchment/30 text-parchment"}`}>
                {t.published ? "Published" : "Hidden"}
              </button>
              <button onClick={() => remove(t.id)} className="text-parchment hover:text-red-400 p-2"><Trash2 className="size-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
