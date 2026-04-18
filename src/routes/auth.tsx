import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/useAuth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In — Sariki Motors" },
      { name: "description", content: "Admin sign in for Sariki Motors." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { user, isAdmin, loading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate({ to: isAdmin ? "/admin" : "/" });
  }, [user, isAdmin, loading, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      if (mode === "signup") {
        const { error: e1 } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (e1) throw e1;
      } else {
        const { error: e1 } = await supabase.auth.signInWithPassword({ email, password });
        if (e1) throw e1;
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-md mx-auto glass-panel p-10">
        <p className="eyebrow mb-4 text-center">Concierge Access</p>
        <h1 className="font-display text-4xl text-cream text-center mb-2">{mode === "signin" ? "Sign in" : "Create account"}</h1>
        <p className="text-parchment text-xs text-center mb-8">The first account created becomes the admin.</p>
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="text-[9px] tracking-[0.3em] uppercase text-parchment block mb-2">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-mahogany/60 border border-whiskey/15 px-4 py-3 text-sm text-cream focus:outline-none focus:border-whiskey" />
          </div>
          <div>
            <label className="text-[9px] tracking-[0.3em] uppercase text-parchment block mb-2">Password</label>
            <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-mahogany/60 border border-whiskey/15 px-4 py-3 text-sm text-cream focus:outline-none focus:border-whiskey" />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={busy} className="w-full bg-whiskey text-espresso py-3 text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow transition-colors disabled:opacity-50">
            {busy ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>
        <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="mt-6 text-xs text-parchment hover:text-whiskey w-full text-center tracking-widest uppercase">
          {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
        </button>
        <Link to="/" className="block mt-4 text-[10px] text-parchment/60 hover:text-whiskey text-center tracking-[0.25em] uppercase">← Return Home</Link>
      </div>
    </div>
  );
}
