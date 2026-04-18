import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { whatsappLink } from "@/lib/cars";
import { useSettings } from "@/lib/useSettings";
import { supabase } from "@/integrations/supabase/client";
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>) => ({
    subject: typeof s.subject === "string" ? s.subject : "",
  }),
  head: () => ({
    meta: [
      { title: "Contact — Sariki Motors" },
      { name: "description", content: "Visit our atelier or reach our concierge by WhatsApp, phone, or email. Private viewings by appointment." },
      { property: "og:title", content: "Contact — Sariki Motors" },
      { property: "og:description", content: "By appointment only." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1, "Required").max(2000),
});

function ContactPage() {
  const { subject } = Route.useSearch();
  const settings = useSettings();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: subject || "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setSubmitting(true);
    const { error: dbErr } = await supabase.from("contact_messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject || null,
      message: parsed.data.message,
    });
    setSubmitting(false);
    if (dbErr) { setError(dbErr.message); return; }
    setSent(true);
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="eyebrow mb-4">Begin the conversation</p>
          <h1 className="font-display text-5xl md:text-7xl text-cream">Get in touch</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3 glass-panel p-8 md:p-12">
            {sent ? (
              <div className="py-16 text-center">
                <CheckCircle2 className="size-12 text-whiskey mx-auto mb-6" strokeWidth={1.5} />
                <h2 className="font-display text-3xl text-cream mb-4">Message received</h2>
                <p className="text-parchment text-sm">A member of our concierge will respond within the hour.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                <Field label="Full Name">
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
                </Field>
                <Field label="Email">
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
                </Field>
                <Field label="Subject">
                  <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input" placeholder="Inspection, Bespoke commission, etc." />
                </Field>
                <Field label="Message">
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input resize-none" />
                </Field>
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <button type="submit" disabled={submitting} className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-whiskey text-espresso px-10 py-4 text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow transition-colors disabled:opacity-50">
                  <Send className="size-4" /> {submitting ? "Sending..." : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-2 space-y-6">
            <InfoBlock Icon={MapPin} label="Atelier" value={[settings.address_line1, settings.address_line2]} />
            <InfoBlock Icon={Phone} label="Telephone" value={[settings.phone]} href={`tel:${settings.phone.replace(/\s/g, "")}`} />
            <InfoBlock Icon={Mail} label="Email" value={[settings.email]} href={`mailto:${settings.email}`} />
            <a
              href={whatsappLink(`Hello ${settings.brand_name}, I'd like to enquire.`, settings.whatsapp_number)}
              target="_blank" rel="noopener noreferrer"
              className="block glass-panel p-6 hover:border-whiskey/40 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="size-10 bg-whiskey text-espresso flex items-center justify-center shrink-0">
                  <MessageCircle className="size-5" />
                </div>
                <div>
                  <div className="eyebrow mb-1">Instant</div>
                  <div className="text-cream text-sm group-hover:text-whiskey transition-colors">Chat on WhatsApp →</div>
                </div>
              </div>
            </a>
          </aside>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: oklch(0.22 0.028 35 / 0.6);
          border: 1px solid oklch(0.72 0.13 60 / 0.15);
          padding: 0.875rem 1rem;
          color: var(--color-cream);
          font-size: 0.875rem;
          transition: border-color 0.2s;
        }
        .input:focus { outline: none; border-color: var(--color-whiskey); }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[9px] tracking-[0.3em] uppercase text-parchment mb-2">{label}</span>
      {children}
    </label>
  );
}

function InfoBlock({ Icon, label, value, href }: { Icon: React.ComponentType<{ className?: string }>; label: string; value: string[]; href?: string }) {
  const Content = (
    <div className="glass-panel p-6 flex gap-4 items-start hover:border-whiskey/40 transition-colors">
      <div className="size-10 border border-whiskey/30 flex items-center justify-center shrink-0">
        <Icon className="size-4 text-whiskey" />
      </div>
      <div>
        <div className="eyebrow mb-1">{label}</div>
        {value.map((v) => <div key={v} className="text-cream text-sm">{v}</div>)}
      </div>
    </div>
  );
  return href ? <a href={href} className="block">{Content}</a> : Content;
}
