import { canonical } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Clock3, Sparkles } from "lucide-react";
import { PEDICURE_INCLUDES, SALON } from "@/lib/site";
import { useSiteContent } from "@/hooks/use-site-content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import pedicure from "@/assets/real-pedicure-wide.jpg";

export const Route = createFileRoute("/menu")({
  head: () => ({
    links: canonical("/menu").links,
    meta: [
      ...canonical("/menu").meta,
      { title: "Nail Salon Menu & Prices in Parker, CO · Get Nailed" },
      { name: "description", content: "Manicure, gel, dip, spa pedicure and waxing prices at Get Nailed Beauty Spa in Parker, CO, near Lone Tree, Castle Rock and Denver." },
      { property: "og:title", content: "Spa Menu · Get Nailed Beauty Spa" },
      { property: "og:description", content: "Find your next manicure or spa pedicure and choose your treatment online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { menu } = useSiteContent();
  const menuViewed = useRef(false);
  useEffect(() => {
    if (menuViewed.current) return;
    menuViewed.current = true;
    window.__lovableEvents?.track?.("project.menu_viewed");
  }, []);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={pedicure} alt="Our pedicure room at Get Nailed" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-deep/65" />
        <div className="mx-auto max-w-6xl px-5 py-14 text-primary-foreground sm:py-20">
          <p className="eyebrow">Get Nailed Beauty Spa · Parker</p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl">The spa menu.</h1>
          <p className="mt-4 max-w-sm font-serif text-2xl text-primary-foreground/90">Beautiful nails. A moment to unwind.</p>
          <Button asChild variant="secondary" className="mt-7 h-12 rounded-sm px-6"><Link to="/book">Book your visit <ArrowUpRight /></Link></Button>
        </div>
      </section>
      <div className="border-b border-border bg-background">
        <nav aria-label="Menu categories" className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3 sm:gap-6">
          {menu.map((cat) => <Button key={cat.category} asChild variant="ghost" className="h-11 shrink-0 rounded-sm px-3 font-normal"><a href={`#menu-${cat.category.toLowerCase()}`}>{cat.category}</a></Button>)}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {menu.map((cat, index) => (
          <section id={`menu-${cat.category.toLowerCase()}`} key={cat.category} className="scroll-mt-36 border-b border-border py-10 first:pt-0 last:border-0 sm:grid sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-10 sm:py-14 lg:grid-cols-[280px_minmax(0,1fr)]">
            <Reveal>
              <p className="text-xs text-muted-foreground">0{index + 1} / The collection</p>
              <h2 className="mt-3 font-display text-4xl text-primary">{cat.category}</h2>
              {cat.category === "Pedicures" && <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{PEDICURE_INCLUDES}</p>}
            </Reveal>
            <ul className="mt-6 divide-y divide-border sm:mt-0">
              {cat.items.map((s) => (
                <li key={s.name}>
                  <Link to="/book" search={{ service: s.name }} className="group grid grid-cols-[minmax(0,1fr)_auto] gap-4 rounded-sm px-2 py-5 transition-colors hover:bg-secondary/50 focus-visible:outline-2 focus-visible:outline-ring sm:px-4">
                    <div className="min-w-0">
                      {s.name === "Cosmo Spa Pedicure" && <span className="mb-2 inline-flex items-center gap-1.5 text-xs text-primary"><Sparkles className="h-3.5 w-3.5" /> Signature ritual</span>}
                      <h3 className="font-serif text-2xl text-primary">{s.name}</h3>
                      {s.note && <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{s.note}</p>}
                      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><Clock3 className="h-3.5 w-3.5" />{s.duration}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between gap-4"><span className="whitespace-nowrap text-base font-medium text-primary">{s.price}</span><span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="h-4 w-4" /></span></div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="border-t border-border bg-secondary/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="font-serif text-3xl text-primary">Your next little luxury.</h2><p className="mt-2 text-sm text-muted-foreground">Have a question? Call <a href={SALON.phoneHref} className="inline-flex min-h-11 items-center underline underline-offset-4">{SALON.phone}</a>.</p></div>
          <Button asChild className="h-12 rounded-sm px-7"><Link to="/book">Book an appointment <ArrowRight /></Link></Button>
        </div>
      </section>
    </>
  );
}
