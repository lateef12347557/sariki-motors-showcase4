import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CompareBar } from "@/components/CompareBar";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-espresso px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="font-display text-7xl text-cream">Not Found</h1>
        <p className="mt-4 text-sm text-parchment font-light">
          The page you seek has driven into the night.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-whiskey text-espresso text-xs uppercase tracking-[0.25em] hover:bg-whiskey-glow transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sariki Motors — Drive Excellence" },
      {
        name: "description",
        content:
          "Sariki Motors curates the world's most exceptional automobiles. A bespoke atelier for collectors and connoisseurs.",
      },
      { name: "author", content: "Sariki Motors" },
      { property: "og:title", content: "Sariki Motors — Drive Excellence" },
      { property: "og:description", content: "Bespoke automotive atelier. Drive Excellence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const [qc] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 30_000 } } }));
  return (
    <QueryClientProvider client={qc}>
      <SiteNav />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFab />
      <CompareBar />
      <Toaster theme="dark" position="top-right" />
    </QueryClientProvider>
  );
}
