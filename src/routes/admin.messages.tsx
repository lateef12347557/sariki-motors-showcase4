import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Trash2, Mail } from "lucide-react";

type M = { id: string; name: string; email: string; subject: string | null; message: string; is_read: boolean; created_at: string };

export const Route = createFileRoute("/admin/messages")({ component: MessagesAdmin });

const fetchAll = async (): Promise<M[]> => {
  const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as M[];
};

function MessagesAdmin() {
  const qc = useQueryClient();
  const { data: msgs = [] } = useQuery({ queryKey: ["admin", "messages"], queryFn: fetchAll });

  const toggleRead = async (m: M) => {
    const { error } = await supabase.from("contact_messages").update({ is_read: !m.is_read }).eq("id", m.id);
    if (error) toast.error(error.message); else qc.invalidateQueries();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete message?")) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); qc.invalidateQueries(); }
  };

  return (
    <div className="space-y-4">
      <p className="text-parchment text-xs tracking-widest uppercase">{msgs.length} messages · {msgs.filter((m) => !m.is_read).length} unread</p>
      {msgs.length === 0 && <div className="glass-panel p-12 text-center text-parchment">No messages yet.</div>}
      {msgs.map((m) => (
        <div key={m.id} className={`glass-panel p-6 ${!m.is_read ? "border-whiskey/40" : ""}`}>
          <div className="flex justify-between items-start mb-3 gap-4">
            <div>
              <div className="text-cream font-medium">{m.name} <span className="text-parchment text-xs ml-2">{m.email}</span></div>
              {m.subject && <div className="text-whiskey text-sm mt-1">{m.subject}</div>}
              <div className="text-parchment/60 text-[10px] uppercase tracking-widest mt-2">{new Date(m.created_at).toLocaleString()}</div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => toggleRead(m)} className="p-2 text-parchment hover:text-whiskey" title={m.is_read ? "Mark unread" : "Mark read"}>
                <Mail className="size-4" fill={m.is_read ? "none" : "currentColor"} />
              </button>
              <a href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject ?? "your enquiry")}`} className="p-2 text-parchment hover:text-whiskey">↩</a>
              <button onClick={() => remove(m.id)} className="p-2 text-parchment hover:text-red-400"><Trash2 className="size-4" /></button>
            </div>
          </div>
          <p className="text-cream/90 text-sm whitespace-pre-wrap">{m.message}</p>
        </div>
      ))}
    </div>
  );
}
