import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/spa-hands.jpg";
import pedicure from "@/assets/spa-pedicure.jpg";
import { StarMark } from "@/components/site/Logo";
import { CURATED_REVIEWS, MENU, SALON } from "@/lib/site";
import { Stars } from "@/components/site/Stars";
import goldfoil from "@/assets/gallery-goldfoil.jpg";
import hygiene from "@/assets/hygiene-branded.jpg";
import floralNails from "@/assets/instagram-floral-nails.jpg.asset.json";
import manicureCare from "@/assets/instagram-manicure-care.jpg.asset.json";
import pedicureSoak from "@/assets/instagram-pedicure-soak.jpg.asset.json";
import spaCare from "@/assets/instagram-spa-care.jpg.asset.json";
import { Droplets, Leaf, Package, ShieldCheck, Sparkles, Wind } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { VisitGuide } from "@/components/site/VisitGuide";

const WHY = [
  { icon: ShieldCheck, title: "Autoclave sterilized", text: "Metal tools are sterilized and opened from a sealed pouch in front of you." },
  { icon: Package, title: "Single-use items", text: "New files, buffers and toe separators for every guest." },
  { icon: Droplets, title: "Lined spa tubs", text: "Disposable liners and full disinfection between every pedicure." },
  { icon: Leaf, title: "Organic products", text: "Organic scrubs, masks and lotions gentle on skin." },
  { icon: Wind, title: "Fresh, clean air", text: "Ventilated stations keep the salon calm and odor-free." },
  { icon: Sparkles, title: "Expert technicians", text: "Licensed, detail-obsessed artists who love what they do." },
];

const TRUST = ["Hospital-grade sterilization", "Single-use files & buffers", "Disposable tub liners", "Organic scrubs & lotions", "CND & OPI products", "Licensed technicians", "Open 7 days"];

const FLOAT = [
  { name: "Cosmo Spa Pedicure", price: "$65", tag: "Signature", pos: "-right-6 top-[18%]" },
  { name: "Pamper Me Pedicure", price: "$60", tag: "Hot stone", pos: "-left-10 top-[42%] hidden sm:block" },
  { name: "Gel Manicure", price: "$40", tag: "Lasts weeks", pos: "-right-2 bottom-[12%]" },
];

const GALLERY = [
  { src: floralNails.url, alt: "Floral French-tip nail art at Get Nailed", span: "row-span-2", href: "https://www.instagram.com/get_nailed_beauty_spa/p/DIUoAZzvqrl/" },
  { src: goldfoil, alt: "Gold foil accent", span: "col-span-1", href: SALON.facebookUrl },
  { src: manicureCare.url, alt: "Manicure care at Get Nailed", span: "col-span-1", href: "https://www.instagram.com/get_nailed_beauty_spa/reel/DIhC-wnx7Xg/" },
  { src: pedicureSoak.url, alt: "Relaxing pedicure soak at Get Nailed", span: "row-span-2", href: "https://www.instagram.com/get_nailed_beauty_spa/reel/DIhnyO7P6Xu/" },
  { src: spaCare.url, alt: "Spa care at Get Nailed", span: "col-span-2", href: "https://www.instagram.com/get_nailed_beauty_spa/reel/DJhnuZAPXAW/" },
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

      <section className="overflow-hidden border-b border-border bg-background py-6" aria-label="Our hygiene promise">
        <div className="flex w-max motion-safe:animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 gap-14 pr-14" aria-hidden={k === 1}>
              {TRUST.map((t) => (
                <span key={t} className="eyebrow flex items-center gap-3 whitespace-nowrap text-primary"><StarMark className="h-3 w-3 text-accent-foreground" />{t}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <WhyUs />

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow text-muted-foreground">Gallery</p><h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-primary md:text-5xl">Our work</h2></div>
            <div className="flex flex-wrap gap-6">
              <a href={SALON.instagramUrl} target="_blank" rel="noreferrer" className="eyebrow text-primary underline-offset-8 hover:underline">Instagram →</a>
              <a href={SALON.facebookUrl} target="_blank" rel="noreferrer" className="eyebrow text-primary underline-offset-8 hover:underline">Facebook →</a>
            </div>
          </div>
          <div className="mt-10 grid grid-flow-dense auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g) => (
              <a key={g.alt} href={g.href} target="_blank" rel="noreferrer" aria-label={`${g.alt} — view original post`} className={cn("group relative overflow-hidden ring-1 ring-border focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4", g.span)}>
                <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="pointer-events-none absolute inset-3 border border-primary-foreground/0 transition-all duration-500 group-hover:inset-4 group-hover:border-primary-foreground/60" />
                <span className="eyebrow absolute inset-x-0 bottom-0 bg-linear-to-t from-deep/80 to-transparent p-4 text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{g.alt}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 md:grid-cols-2">
        <Reveal className="group relative"><div className="absolute -inset-4 border border-accent/50 transition-all duration-700 group-hover:-inset-6" /><div className="relative overflow-hidden"><img src={pedicure} alt="Pedicure chairs and petal-filled basins in our teal spa room" width={1200} height={1408} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" /></div></Reveal>
        <div>
          <p className="eyebrow text-muted-foreground">Signature ritual</p>
          <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-primary md:text-5xl">Cosmo Spa Pedicure</h2>
          <p className="mt-6 font-serif text-xl italic text-foreground/80">Choose Green Tea & Honey, Chamomile, Pearl or Onsen. Every spa pedicure includes a longer massage, hot towel wrap and hot stone massage.</p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {pedis.slice(0, 4).map((p) => (
              <li key={p.name}><Link to="/book" search={{ service: p.name }} className="group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-primary">
                <span className="font-serif text-xl">{p.name}</span>
                <span className="font-display text-xl text-primary"><span className="eyebrow mr-3 text-[0.6rem] text-accent-foreground opacity-0 transition-opacity group-hover:opacity-100">Book →</span>{p.price}</span>
              </Link></li>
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
              <figure key={r.author} className="group relative bg-card p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <span className="absolute right-6 top-2 font-display text-7xl text-accent/40 transition-colors group-hover:text-accent">“</span>
                <Stars value={r.rating} />
                <blockquote className="mt-4 font-serif text-lg italic leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="eyebrow mt-6 text-muted-foreground">{r.author} · {r.source === "google" ? "Google" : "Yelp"}</figcaption>
              </figure>
            ))}
          </div>
          <Link to="/reviews" className="eyebrow mt-10 inline-block text-primary underline-offset-8 hover:underline">Read all reviews →</Link>
        </div>
      </section>

      <VisitGuide />

      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <p className="eyebrow text-muted-foreground">{SALON.address}</p>
        <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-primary md:text-5xl">Reserve your moment</h2>
        <p className="mx-auto mt-4 max-w-md font-serif text-xl italic text-foreground/80">Book online in under a minute. We'll confirm by phone.</p>
        <Link to="/book" className="eyebrow mt-8 inline-block bg-primary px-10 py-4 text-primary-foreground transition-colors hover:bg-deep">Book now</Link>
      </section>
    </>
  );
}

function WhyUs() {
  const [active, setActive] = useState(0);
  const cur = WHY[active] ?? WHY[0]!;
  const ActiveIcon = cur.icon;
  return (
    <section className="relative bg-background py-28 text-foreground">
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow flex items-center gap-3 text-muted-foreground"><span className="h-px w-10 bg-primary" />Why choose us</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-[0.04em] text-primary md:text-6xl">Clean is our<br /><span className="font-serif italic text-accent-foreground">first</span> luxury</h2>
          </div>
          <p className="max-w-sm font-serif text-xl italic text-foreground/70">Your health comes before the polish. Every visit follows a strict hygiene ritual — so all you have to do is relax.</p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="relative">
            <div className="group relative overflow-hidden">
              <img src={hygiene} alt="Get Nailed sterilization station with sealed tool pouches, autoclave and branded towels" width={1600} height={1100} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 lg:aspect-auto lg:h-[620px]" />
              <div className="pointer-events-none absolute inset-4 border border-primary-foreground/40" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-deep via-deep/70 to-transparent p-8 pt-24">
                <div key={active} className="flex items-start gap-5 animate-in fade-in slide-in-from-bottom-3 duration-500">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground shadow-[0_0_40px_-5px_var(--accent)]"><ActiveIcon className="h-6 w-6" /></span>
                  <div className="min-w-0">
                    <p className="eyebrow text-accent">Promise {String(active + 1).padStart(2, "0")} / {String(WHY.length).padStart(2, "0")}</p>
                    <p className="mt-1 font-display text-2xl tracking-[0.04em] md:text-3xl">{cur.title}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-3 -top-3 hidden rotate-6 bg-deep px-5 py-4 text-center text-primary-foreground shadow-2xl md:block">
              <span className="block font-display text-4xl text-accent">100%</span>
              <span className="eyebrow text-[0.6rem] opacity-70">tools sterilized</span>
            </div>
          </Reveal>

          <ul className="flex flex-col justify-center divide-y divide-border border-y border-border">
            {WHY.map(({ icon: Icon, title, text }, i) => {
              const on = i === active;
              return (
                <li key={title}>
                  <button type="button" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-pressed={on}
                    className="group relative grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 py-5 text-left outline-hidden focus-visible:ring-2 focus-visible:ring-accent">
                    <span className={cn("absolute inset-y-0 left-0 w-0.5 bg-primary transition-transform duration-500 origin-top", on ? "scale-y-100" : "scale-y-0")} />
                    <span className={cn("pl-4 font-display text-sm tabular-nums transition-colors", on ? "text-primary" : "text-muted-foreground")}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className={cn("block font-serif text-2xl transition-all duration-500", on ? "translate-x-1 text-primary" : "text-foreground/70 group-hover:text-foreground")}>{title}</span>
                      <span className={cn("grid transition-all duration-500", on ? "grid-rows-[1fr] text-muted-foreground" : "grid-rows-[0fr] opacity-0")}>
                        <span className="overflow-hidden"><span className="block pt-2 text-sm leading-relaxed">{text}</span></span>
                      </span>
                    </span>
                    <span className={cn("grid h-11 w-11 place-items-center rounded-full border transition-all duration-500", on ? "rotate-0 border-primary bg-primary text-primary-foreground" : "-rotate-12 border-border text-primary")}><Icon className="h-5 w-5" /></span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <Reveal className="mt-16 grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-4" delay={150}>
          {[["Sealed", "tool pouches"], ["New", "files every guest"], ["Lined", "spa tubs"], ["Licensed", "nail artists"]].map(([a, b]) => (
            <div key={a} className="bg-background px-6 py-8 text-center transition-colors hover:bg-secondary">
              <span className="block font-display text-3xl tracking-[0.05em] text-primary">{a}</span>
              <span className="eyebrow mt-2 block text-muted-foreground">{b}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
