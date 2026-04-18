import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { fetchSettings, type SiteSettings } from "@/lib/queries";

export const Route = createFileRoute("/admin/settings")({ component: SettingsAdmin });

function SettingsAdmin() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["site_settings"], queryFn: fetchSettings });
  const [f, setF] = useState<SiteSettings | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (data && !f) setF(data); }, [data, f]);
  if (!f) return <p className="text-parchment">Loading…</p>;

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase.from("site_settings").update({
      brand_name: f.brand_name, tagline: f.tagline, phone: f.phone, email: f.email,
      whatsapp_number: f.whatsapp_number, address_line1: f.address_line1, address_line2: f.address_line2,
    }).eq("id", 1);
    setBusy(false);
    if (error) toast.error(error.message);
    else { toast.success("Saved — public site updated"); qc.invalidateQueries({ queryKey: ["site_settings"] }); }
  };

  const I = (k: keyof SiteSettings, label: string, hint?: string) => (
    <label className="block">
      <span className="block text-[9px] tracking-[0.3em] uppercase text-parchment mb-2">{label}</span>
      <input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="w-full bg-mahogany/60 border border-whiskey/15 px-4 py-3 text-sm text-cream focus:outline-none focus:border-whiskey" />
      {hint && <span className="block text-[10px] text-parchment/60 mt-1">{hint}</span>}
    </label>
  );

  return (
    <form onSubmit={save} className="glass-panel p-8 max-w-2xl space-y-5">
      {I("brand_name", "Brand name")}
      {I("tagline", "Tagline")}
      {I("phone", "Phone")}
      {I("email", "Email")}
      {I("whatsapp_number", "WhatsApp number", "Digits only with country code, e.g. 15551234567")}
      {I("address_line1", "Address line 1")}
      {I("address_line2", "Address line 2")}
      <button type="submit" disabled={busy} className="bg-whiskey text-espresso px-8 py-3 text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow disabled:opacity-50">
        {busy ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
