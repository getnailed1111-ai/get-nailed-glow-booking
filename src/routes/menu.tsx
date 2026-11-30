import { createFileRoute, Link } from "@tanstack/react-router";
import { MENU, PEDICURE_INCLUDES } from "@/lib/site";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Spa Menu & Prices · Get Nailed Beauty Spa" },
      { name: "description", content: "Manicures, Cosmo Spa pedicures, kids services, nail art and waxing in Parker, CO." },
      { property: "og:title", content: "Spa Menu · Get Nailed Beauty Spa" },
      { property: "og:description", content: "Manicures, spa pedicures and waxing with prices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-20">
      <p className="eyebrow text-center text-muted-foreground">Our services</p>
      <h1 className="mt-4 text-center font-display text-5xl tracking-[0.06em] text-primary">Spa Menu</h1>
      {MENU.map((cat) => (
        <section key={cat.category} className="mt-16">
          <h2 className="eyebrow border-b border-primary pb-3 text-primary">{cat.category}</h2>
          {cat.category === "Pedicures" && <p className="mt-4 font-serif italic text-muted-foreground">{PEDICURE_INCLUDES}</p>}
          <ul className="divide-y divide-border">
            {cat.items.map((s) => (
              <li key={s.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-5">
                <div className="min-w-0">
                  <p className="font-serif text-2xl">{s.name}</p>
                  {s.note && <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>}
                  <p className="eyebrow mt-2 text-muted-foreground/80">{s.duration}</p>
                </div>
                <p className="font-display text-2xl text-primary">{s.price}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="mt-16 text-center">
        <Link to="/book" className="eyebrow inline-block bg-primary px-10 py-4 text-primary-foreground hover:bg-deep">Book a service</Link>
      </div>
    </div>
  );
}
