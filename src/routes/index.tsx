import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/spa-hands.jpg";
import pedicure from "@/assets/spa-pedicure.jpg";
import { StarMark } from "@/components/site/Logo";
import { CURATED_REVIEWS, MENU, SALON } from "@/lib/site";
import { Stars } from "@/components/site/Stars";
import goldfoil from "@/assets/gallery-goldfoil.jpg";
import hygiene from "@/assets/hygiene-branded.jpg";
import nailart from "@/assets/gallery-nailart.jpg";
import soak from "@/assets/gallery-soak.jpg";
import manicure from "@/assets/gallery-manicure.jpg";
import { Droplets, Leaf, Package, ShieldCheck, Sparkles, Wind } from "lucide-react";
import { cn } from "@/lib/utils";

const WHY = [
  { icon: ShieldCheck, title: "Autoclave sterilized", text: "Metal tools are sterilized and opened from a sealed pouch in front of you." },
  { icon: Package, title: "Single-use items", text: "New files, buffers and toe separators for every guest." },
  { icon: Droplets, title: "Lined spa tubs", text: "Disposable liners and full disinfection between every pedicure." },
  { icon: Leaf, title: "Organic products", text: "Organic scrubs, masks and lotions gentle on skin." },
  { icon: Wind, title: "Fresh, clean air", text: "Ventilated stations keep the salon calm and odor-free." },
  { icon: Sparkles, title: "Expert technicians", text: "Licensed, detail-obsessed artists who love what they do." },
];

const FLOAT = [
  { name: "Cosmo Spa Pedicure", price: "$65", tag: "Signature", pos: "-right-6 top-[18%]" },
  { name: "Pamper Me Pedicure", price: "$60", tag: "Hot stone", pos: "-left-10 top-[42%] hidden sm:block" },
  { name: "Gel Manicure", price: "$40", tag: "Lasts weeks", pos: "-right-2 bottom-[12%]" },
];

const GALLERY = [
  { src: nailart, alt: "Aqua floral nail art", span: "row-span-2" },
  { src: goldfoil, alt: "Gold foil accent", span: "col-span-1" },
  { src: soak, alt: "Petal pedicure soak", span: "col-span-1" },
  { src: manicure, alt: "Deep teal gel manicure", span: "row-span-2" },
  { src: pedicure, alt: "Our pedicure lounge", span: "col-span-2" },
];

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
        <StarMark dot={false} className="pointer-events-none absolute -left-40 -top-40 h-[620px] w-[620px] text-primary-foreground/[0.04] motion-safe:animate-[spin_120s_linear_infinite]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.05fr_1fr] md:py-28">
          <div>
            <p className="eyebrow flex items-center gap-3 text-accent"><span className="h-px w-10 bg-accent" />Beauty Spa · Parker, Colorado</p>
            <h1 className="mt-8 font-display text-5xl leading-[1.02] tracking-[0.04em] md:text-7xl">
              Where nails<br />become <span className="font-serif italic text-accent">art</span>
            </h1>
            <p className="mt-8 max-w-md font-serif text-xl italic leading-relaxed opacity-85">A chic, spotless sanctuary for hands and feet — sterilized tools, organic rituals and quiet luxury in every detail.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/book" className="eyebrow bg-accent px-8 py-4 text-accent-foreground shadow-[0_10px_40px_-10px_var(--accent)] transition-all hover:-translate-y-0.5 hover:bg-primary-foreground">Book an appointment</Link>
              <Link to="/menu" className="eyebrow border border-primary-foreground/30 px-8 py-4 transition-colors hover:border-accent hover:text-accent">Explore the menu</Link>
            </div>
            <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-primary-foreground/15 pt-8">
              <div><dt className="eyebrow opacity-60">Rating</dt><dd className="mt-2 font-display text-3xl">4.9★</dd></div>
              <div><dt className="eyebrow opacity-60">Tools</dt><dd className="mt-2 font-display text-3xl">100%</dd><dd className="text-xs opacity-60">sterilized</dd></div>
              <div><dt className="eyebrow opacity-60">Open</dt><dd className="mt-2 font-display text-3xl">7</dd><dd className="text-xs opacity-60">days a week</dd></div>
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-t-full border border-accent/40" />
            <img src={hero} alt="Hands with glossy aqua almond nails beside a teal petal bowl" width={1600} height={1104} fetchPriority="high" className="relative aspect-[4/5] w-full rounded-t-full object-cover" />
            <img src={goldfoil} alt="White almond nails with gold foil accent" width={960} height={960} className="absolute -bottom-8 -left-10 h-36 w-36 rounded-full border-4 border-deep object-cover md:h-44 md:w-44" />
            {FLOAT.map((f, i) => (
              <Link key={f.name} to="/book" search={{ service: f.name }} aria-label={`Book ${f.name}`}
                className={cn("absolute z-10 bg-background/95 px-5 py-3 text-foreground shadow-xl backdrop-blur-sm transition-transform hover:scale-105 hover:bg-background motion-safe:animate-[float_6s_ease-in-out_infinite]", f.pos)}
                style={{ animationDelay: `${i * 1.3}s` }}>
                <span className="eyebrow block text-[0.6rem] text-muted-foreground">{f.tag}</span>
                <span className="block font-serif text-lg leading-tight">{f.name}</span>
                <span className="flex items-center justify-between gap-4 font-display text-primary">{f.price}<span className="eyebrow text-[0.55rem] text-accent-foreground">Book →</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-3 px-5 py-6">
          {["Hospital-grade sterilization", "Single-use files & buffers", "Disposable tub liners", "Organic scrubs & lotions", "CND & OPI products"].map((t) => (
            <span key={t} className="eyebrow flex items-center gap-2 text-primary"><StarMark className="h-3 w-3" />{t}</span>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep py-24 text-primary-foreground">
        <div className="pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true">
          <div className="grid h-full grid-cols-8 place-items-center gap-10 p-10">{Array.from({ length: 48 }, (_, i) => <StarMark key={i} className="h-10 w-10" />)}</div>
        </div>
        <div className="relative mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-accent">Why choose us</p>
            <h2 className="mt-4 font-display text-4xl tracking-[0.05em] md:text-6xl">Clean is our first luxury</h2>
            <p className="mt-6 font-serif text-xl italic opacity-85">Your health comes before the polish. Every visit follows a strict hygiene ritual — so all you have to do is relax.</p>
          </div>
          <div className="relative mt-14">
            <div className="absolute -inset-3 border border-accent/40 md:-inset-5" />
            <img src={hygiene} alt="Get Nailed sterilization station with sealed tool pouches, autoclave and branded towels" width={1600} height={1100} loading="lazy" className="relative w-full object-cover shadow-2xl" />
          </div>
          <ul className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/50 text-accent"><Icon className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block font-serif text-xl">{title}</span><span className="mt-1 block text-sm opacity-70">{text}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow text-muted-foreground">Gallery</p><h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-primary md:text-5xl">Our work</h2></div>
            <a href={SALON.facebookUrl} target="_blank" rel="noreferrer" className="eyebrow text-primary underline-offset-8 hover:underline">More on Facebook →</a>
          </div>
          <div className="mt-10 grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g) => (
              <figure key={g.alt} className={cn("group relative overflow-hidden", g.span)}>
                <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="eyebrow absolute inset-x-0 bottom-0 bg-linear-to-t from-deep/80 to-transparent p-4 text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">{g.alt}</figcaption>
              </figure>
            ))}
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
