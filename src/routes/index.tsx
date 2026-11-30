import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/spa-hands.jpg";
import pedicure from "@/assets/spa-pedicure.jpg";
import { StarMark } from "@/components/site/Logo";
import { CURATED_REVIEWS, MENU, SALON } from "@/lib/site";
import { Stars } from "@/components/site/Stars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Get Nailed Beauty Spa · Luxury Nail Salon in Parker, CO" },
      { name: "description", content: "Chic, clean and calm. Luxury manicures, Cosmo Spa pedicures and waxing in Parker, Colorado. Book online." },
      { property: "og:title", content: "Get Nailed Beauty Spa · Parker, CO" },
      { property: "og:description", content: "Luxury manicures, spa pedicures and waxing. Book online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const pedis = MENU.find((m) => m.category === "Pedicures")?.items ?? [];
  return (
    <>
      <section className="relative overflow-hidden bg-deep text-primary-foreground">
        <img src={hero} alt="Hands with glossy aqua almond nails beside a teal petal bowl" width={1600} height={1104} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-linear-to-r from-deep via-deep/70 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-5 py-28 md:py-40">
          <p className="eyebrow text-accent">Beauty Spa · Parker, Colorado</p>
          <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[1.05] tracking-[0.06em] md:text-7xl">The art of the perfect nail</h1>
          <p className="mt-6 max-w-lg font-serif text-xl italic opacity-85">A chic, clean and calm escape for hands and feet. Life is not perfect, but your nails can be.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/book" className="eyebrow bg-accent px-8 py-4 text-accent-foreground transition-colors hover:bg-primary-foreground">Book an appointment</Link>
            <Link to="/menu" className="eyebrow border border-primary-foreground/40 px-8 py-4 transition-colors hover:border-accent hover:text-accent">View spa menu</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 md:grid-cols-2">
        <img src={pedicure} alt="Pedicure chairs and petal-filled basins in our teal spa room" width={1200} height={1408} loading="lazy" className="aspect-[4/5] w-full object-cover" />
        <div>
          <p className="eyebrow text-muted-foreground">Signature ritual</p>
          <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-primary md:text-5xl">Cosmo Spa Pedicure</h2>
          <p className="mt-6 font-serif text-xl italic text-foreground/80">Choose Green Tea & Honey, Chamomile, Pearl or Onsen. Every spa pedicure includes a longer massage, hot towel wrap and hot stone massage.</p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {pedis.slice(0, 4).map((p) => (
              <li key={p.name} className="flex items-baseline justify-between gap-4 py-4">
                <span className="font-serif text-xl">{p.name}</span>
                <span className="font-display text-xl text-primary">{p.price}</span>
              </li>
            ))}
          </ul>
          <Link to="/menu" className="eyebrow mt-8 inline-block text-primary underline-offset-8 hover:underline">Full spa menu →</Link>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <StarMark className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-6 font-display text-4xl tracking-[0.05em] text-primary">Loved in Parker</h2>
          <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
            {CURATED_REVIEWS.map((r) => (
              <figure key={r.author} className="bg-card p-8 shadow-sm">
                <Stars value={r.rating} />
                <blockquote className="mt-4 font-serif text-lg italic leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="eyebrow mt-6 text-muted-foreground">{r.author} · {r.source === "google" ? "Google" : "Yelp"}</figcaption>
              </figure>
            ))}
          </div>
          <Link to="/reviews" className="eyebrow mt-10 inline-block text-primary underline-offset-8 hover:underline">Read all reviews →</Link>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <p className="eyebrow text-muted-foreground">{SALON.address}</p>
        <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-primary md:text-5xl">Reserve your moment</h2>
        <p className="mx-auto mt-4 max-w-md font-serif text-xl italic text-foreground/80">Book online in under a minute. We'll confirm by phone.</p>
        <Link to="/book" className="eyebrow mt-8 inline-block bg-primary px-10 py-4 text-primary-foreground transition-colors hover:bg-deep">Book now</Link>
      </section>
    </>
  );
}
