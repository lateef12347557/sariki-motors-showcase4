import { createFileRoute, Outlet, Link, useNavigate, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Car as CarIcon, Settings as SettingsIcon, Quote, Inbox, LogOut } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Sariki Motors" }, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (loading) return;
    if (!user) navigate({ to: "/auth" });
    else if (!isAdmin) navigate({ to: "/" });
  }, [user, isAdmin, loading, navigate]);

  if (loading || !user || !isAdmin) {
    return <div className="pt-40 text-center text-parchment text-sm tracking-widest uppercase">Loading...</div>;
  }

  const items = [
    { to: "/admin", label: "Cars", Icon: CarIcon, exact: true },
    { to: "/admin/settings", label: "Settings", Icon: SettingsIcon, exact: false },
    { to: "/admin/testimonials", label: "Testimonials", Icon: Quote, exact: false },
    { to: "/admin/messages", label: "Messages", Icon: Inbox, exact: false },
  ] as const;

  return (
    <div className="pt-28 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="eyebrow mb-3">Atelier Admin</p>
            <h1 className="font-display text-4xl text-cream">Dashboard</h1>
          </div>
          <button
            onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/" }); }}
            className="inline-flex items-center gap-2 self-start px-4 py-2 border border-whiskey/30 text-xs uppercase tracking-[0.25em] text-parchment hover:text-whiskey"
          >
            <LogOut className="size-3" /> Sign out
          </button>
        </div>

        <nav className="flex gap-2 mb-10 border-b border-whiskey/15 overflow-x-auto">
          {items.map((it) => {
            const active = it.exact ? location.pathname === it.to : location.pathname.startsWith(it.to);
            return (
              <Link
                key={it.to}
                to={it.to}
                className={`inline-flex items-center gap-2 px-4 py-3 text-[11px] uppercase tracking-[0.25em] border-b-2 -mb-px transition-colors ${
                  active ? "border-whiskey text-whiskey" : "border-transparent text-parchment hover:text-cream"
                }`}
              >
                <it.Icon className="size-3.5" /> {it.label}
              </Link>
            );
          })}
        </nav>

        <Outlet />
      </div>
    </div>
  );
}
