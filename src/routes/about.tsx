import { createFileRoute } from "@tanstack/react-router";
import aboutImg from "@/assets/about-atelier.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Heritage — Sariki Motors" },
      { name: "description", content: "For over three decades, Sariki Motors has connected discerning collectors with the world's most exceptional automobiles." },
      { property: "og:title", content: "Heritage — Sariki Motors" },
      { property: "og:description", content: "Three decades of curating exceptional motorcars." },
      { property: "og:image", content: aboutImg },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pt-32">
      <section className="max-w-5xl mx-auto px-6 text-center mb-24">
        <p className="eyebrow mb-6">Established 1991</p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-cream leading-[1.05]">
          Three decades of <em className="italic text-whiskey">exceptional</em> motorcars
        </h1>
      </section>

      <section className="relative h-[60vh] overflow-hidden mb-24">
        <img src={aboutImg} alt="Sariki Motors atelier" loading="lazy" width={1920} height={1080} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/30" />
      </section>

      <section className="max-w-4xl mx-auto px-6 grid md:grid-cols-2 gap-16 mb-32">
        <div>
          <p className="eyebrow mb-4">Our Mission</p>
          <h2 className="font-display text-3xl text-cream mb-4">Custodians, not merchants.</h2>
          <p className="text-parchment leading-relaxed font-light">
            We believe a great motorcar deserves a great owner. Each acquisition is a careful
            introduction — a matching of soul to chassis. We do not sell cars. We facilitate
            relationships that last generations.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Our Vision</p>
          <h2 className="font-display text-3xl text-cream mb-4">A living archive of excellence.</h2>
          <p className="text-parchment leading-relaxed font-light">
            From restored heritage classics to commissioned electric flagships, we build a
            collection that honours the past while engineering tomorrow. Always with the same
            standard: uncompromising.
          </p>
        </div>
      </section>

      <section className="bg-mahogany/40 border-y border-whiskey/10 py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            ["33", "Years"],
            ["1,200+", "Motorcars Placed"],
            ["48", "Countries Served"],
            ["100%", "Concierge Service"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-5xl md:text-6xl text-whiskey">{n}</div>
              <div className="eyebrow mt-3">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-32 text-center">
        <p className="eyebrow mb-6">Our Promise</p>
        <blockquote className="font-display text-3xl md:text-4xl text-cream italic leading-relaxed">
          "We will never sell you a motorcar we would not own ourselves."
        </blockquote>
        <div className="mt-8 text-parchment text-sm tracking-widest uppercase">
          — Aurelio Sariki, Founder
        </div>
      </section>
    </div>
  );
}
