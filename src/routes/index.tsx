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
import { ArrowUpRight, Droplets, Leaf, Package, ShieldCheck, Sparkles, Wind } from "lucide-react";
import { cn } from "@/lib/utils";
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
  { name: "Cosmo Spa Pedicure", price: "$65", tag: "Signature", pos: "right-0 top-[18%] sm:-right-6" },
  { name: "Pamper Me Pedicure", price: "$60", tag: "Hot stone", pos: "-left-10 top-[42%] hidden sm:block" },
  { name: "Gel Manicure", price: "$40", tag: "Lasts weeks", pos: "-right-2 bottom-[12%]" },
];

const GALLERY = [
  { src: floralNails.url, alt: "Floral French-tip nail art at Get Nailed", span: "row-span-2", href: "https://www.instagram.com/get_nailed_beauty_spa/p/DIUoAZzvqrl/" },
  { src: goldfoil, alt: "Gold foil accent", span: "col-span-1", href: SALON.facebookUrl },
  { src: manicureCare.url, alt: "Manicure care at Get Nailed", span: "col-span-1", href: "https://www.instagram.com/get_nailed_beauty_spa/reel/DIhC-wnx7Xg/" },
  { src: pedicureSoak.url, alt: "Relaxing pedicure soak at Get Nailed", span: "col-span-2 md:col-span-1 md:row-span-2", href: "https://www.instagram.com/get_nailed_beauty_spa/reel/DIhnyO7P6Xu/" },
  { src: spaCare.url, alt: "Spa care at Get Nailed", span: "col-span-2", href: "https://www.instagram.com/get_nailed_beauty_spa/reel/DJhnuZAPXAW/" },
];

const RITUAL = ["Soak", "Shape", "Ritual", "Massage"];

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
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.05fr_1fr] md:gap-12 md:py-28">
          <div>
            <p className="eyebrow flex items-center gap-3 text-accent"><span className="h-px w-10 bg-accent" />Beauty Spa · Parker, Colorado</p>
            <h1 className="mt-6 font-display text-[2.75rem] leading-[1.02] tracking-[0.04em] sm:text-5xl md:mt-8 md:text-7xl">
              Where nails<br />become <span className="font-serif italic text-accent">art</span>
            </h1>
            <p className="mt-6 max-w-md font-serif text-lg italic leading-relaxed opacity-85 sm:text-xl md:mt-8">A chic, spotless sanctuary for hands and feet — sterilized tools, organic rituals and quiet luxury in every detail.</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:gap-4 md:mt-10">
              <Link to="/book" className="eyebrow inline-flex min-h-12 items-center justify-center bg-accent px-8 py-3.5 text-accent-foreground shadow-[0_10px_40px_-10px_var(--accent)] transition-all hover:-translate-y-0.5 hover:bg-primary-foreground">Book an appointment</Link>
              <Link to="/menu" className="eyebrow inline-flex min-h-12 items-center justify-center border border-primary-foreground/30 px-8 py-3.5 transition-colors hover:border-accent hover:text-accent">Explore the menu</Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-6 sm:gap-6 md:mt-14 md:pt-8">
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

      <section className="bg-secondary py-16 md:py-24" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="grid grid-cols-1 gap-5 sm:flex sm:flex-wrap sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="eyebrow text-muted-foreground">Gallery</p>
              <h2 id="gallery-heading" className="mt-4 font-display text-3xl tracking-[0.05em] text-primary sm:text-4xl md:text-5xl">Our work</h2>
            </div>
            <div className="grid w-full shrink-0 grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:gap-3">
              <a href={SALON.instagramUrl} target="_blank" rel="noreferrer" className="eyebrow inline-flex min-h-11 items-center justify-center gap-2 border border-primary/25 px-3 py-2.5 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:px-4">Instagram<ArrowUpRight className="h-3.5 w-3.5 shrink-0" /></a>
              <a href={SALON.facebookUrl} target="_blank" rel="noreferrer" className="eyebrow inline-flex min-h-11 items-center justify-center gap-2 border border-primary/25 px-3 py-2.5 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:px-4">Facebook<ArrowUpRight className="h-3.5 w-3.5 shrink-0" /></a>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-2 sm:auto-rows-[210px] sm:gap-3 md:grid-cols-4 md:gap-4">
            {GALLERY.map((g) => (
              <a key={g.alt} href={g.href} target="_blank" rel="noreferrer" aria-label={`${g.alt} — view original post`} className={cn("group relative overflow-hidden rounded-md ring-1 ring-border transition-shadow duration-500 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4", g.span)}>
                <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep/80 via-deep/10 to-transparent" />
                <div className="pointer-events-none absolute inset-2 border border-primary-foreground/0 transition-all duration-500 group-hover:inset-3 group-hover:border-primary-foreground/50" />
                <span className="eyebrow absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-[0.58rem] leading-snug text-primary-foreground sm:p-4">
                  <span className="line-clamp-2">{g.alt}</span>
                  <span className="shrink-0 whitespace-nowrap opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">View ↗</span>
                </span>
              </a>
            ))}
          </div>
          <p className="eyebrow mt-5 text-muted-foreground md:hidden">Tap any photo to open the original post</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-14 md:py-24" aria-labelledby="signature-heading">
        <Reveal className="group relative"><div className="absolute -inset-2 border border-accent/50 transition-all duration-700 group-hover:-inset-4 md:-inset-4 md:group-hover:-inset-6" /><div className="relative overflow-hidden rounded-md"><img src={pedicure} alt="Pedicure chairs and petal-filled basins in our teal spa room" width={1200} height={1408} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" /></div></Reveal>
        <div className="min-w-0">
          <p className="eyebrow text-muted-foreground">Signature ritual</p>
          <h2 id="signature-heading" className="mt-4 font-display text-3xl tracking-[0.05em] text-primary sm:text-4xl md:text-5xl">Cosmo Spa Pedicure</h2>
          <p className="mt-6 font-serif text-lg italic leading-relaxed text-foreground/80 md:text-xl">Choose Green Tea & Honey, Chamomile, Pearl or Onsen. Every spa pedicure includes a longer massage, hot towel wrap and hot stone massage.</p>
          <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
            {RITUAL.map((step, i) => (
              <li key={step} className="border-t border-border pt-3">
                <span className="eyebrow text-[0.6rem] text-accent-foreground">{`0${i + 1}`}</span>
                <span className="mt-1 block font-serif text-lg text-primary">{step}</span>
              </li>
            ))}
          </ol>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {pedis.slice(0, 4).map((p) => (
              <li key={p.name}><Link to="/book" search={{ service: p.name }} className="group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-primary">
                <span className="font-serif text-lg md:text-xl">{p.name}</span>
                <span className="font-display text-lg text-primary md:text-xl"><span className="eyebrow mr-3 text-[0.6rem] text-accent-foreground opacity-0 transition-opacity group-hover:opacity-100">Book →</span>{p.price}</span>
              </Link></li>
            ))}
          </ul>
          <Link to="/menu" className="eyebrow mt-8 inline-flex min-h-11 items-center text-primary underline-offset-8 hover:underline">Full spa menu →</Link>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="text-center">
            <StarMark className="mx-auto h-10 w-10 text-primary" />
            <p className="eyebrow mt-6 text-muted-foreground">Reviews</p>
            <h2 id="reviews-heading" className="mt-4 font-display text-3xl tracking-[0.05em] text-primary sm:text-4xl md:text-5xl">Loved in Parker</h2>
            <p className="mx-auto mt-5 max-w-md font-serif text-lg italic text-muted-foreground">Kind words from guests who keep coming back.</p>
          </Reveal>
          <div className="mt-10 grid gap-4 text-left md:mt-14 md:grid-cols-3 md:gap-6">
            {CURATED_REVIEWS.map((r) => (
              <figure key={r.author} className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-card p-6 shadow-sm ring-1 ring-border transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl md:p-8">
                <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-6 font-display text-8xl text-accent/30 transition-colors duration-500 group-hover:text-accent/60">“</span>
                <Stars value={r.rating} />
                <blockquote className="mt-4 font-serif text-lg italic leading-relaxed text-foreground/85">“{r.text}”</blockquote>
                <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="eyebrow min-w-0 truncate text-muted-foreground">{r.author}</span>
                  <span className="eyebrow shrink-0 border border-primary/25 px-3 py-1.5 text-primary">{r.source === "google" ? "Google" : "Yelp"}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
            <Link to="/reviews" className="eyebrow inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-7 py-3.5 text-primary-foreground transition-colors hover:bg-deep">Read all reviews</Link>
            <a href={SALON.googleReviewUrl} target="_blank" rel="noreferrer" className="eyebrow inline-flex min-h-12 items-center justify-center gap-2 border border-primary/25 px-7 py-3.5 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">Review us on Google<ArrowUpRight className="h-3.5 w-3.5 shrink-0" /></a>
          </div>
        </div>
      </section>

      <VisitGuide />

      <section className="px-5 py-16 md:py-24" aria-labelledby="cta-heading">
        <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-xl bg-deep px-6 py-14 text-center text-primary-foreground md:px-12 md:py-20">
          <StarMark dot={false} className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 text-primary-foreground/[0.06] motion-safe:animate-[spin_120s_linear_infinite]" />
          <StarMark className="relative mx-auto h-8 w-8 text-accent" />
          <p className="eyebrow relative mt-6 text-primary-foreground/70">{SALON.address}</p>
          <h2 id="cta-heading" className="relative mt-4 font-display text-3xl tracking-[0.05em] sm:text-4xl md:text-5xl">Reserve your moment</h2>
          <p className="relative mx-auto mt-4 max-w-md font-serif text-lg italic text-primary-foreground/80 md:text-xl">Book online in under a minute. We'll confirm by phone.</p>
          <div className="relative mt-9 grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
            <Link to="/book" className="eyebrow inline-flex min-h-12 items-center justify-center bg-accent px-9 py-3.5 text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-foreground">Book now</Link>
            <a href={SALON.phoneHref} className="eyebrow inline-flex min-h-12 items-center justify-center gap-2 border border-primary-foreground/30 px-9 py-3.5 transition-colors hover:border-accent hover:text-accent">Call the salon</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function WhyUs() {
  return (
    <section className="relative isolate overflow-hidden bg-deep text-primary-foreground" aria-labelledby="why-heading">
      <img src={hygiene} alt="Get Nailed sterilization station with sealed tool pouches, autoclave and branded towels" width={1600} height={1100} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-[55%_center] lg:object-center" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-deep/45" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-linear-to-t from-deep via-deep/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-linear-to-b from-deep/80 to-transparent" />
      <div className="relative mx-auto flex min-h-[740px] max-w-6xl flex-col px-5 py-12 md:py-16">
        <Reveal className="max-w-xl">
          <p className="eyebrow flex items-center gap-3 text-primary-foreground"><span className="h-px w-8 bg-accent" />Why choose us</p>
          <h2 id="why-heading" className="mt-4 font-display text-4xl leading-tight md:text-5xl">Clean is our<br /><span className="font-serif italic">first luxury.</span></h2>
        </Reveal>
        <div className="h-24 shrink-0 md:h-32" aria-hidden="true" />
        <ul className="mt-auto grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {WHY.map(({ icon: Icon, title, text }) => (
              <li key={title} className="relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 overflow-hidden rounded-xl border border-primary-foreground/25 bg-deep/55 p-5 shadow-lg shadow-deep/30 ring-1 ring-primary-foreground/10 ring-inset backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 hover:-translate-y-1 hover:border-primary-foreground/40 hover:bg-deep/45 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-6">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary-foreground/25 via-primary-foreground/5 to-transparent" />
                <Icon className="relative mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <div className="relative min-w-0">
                  <h3 className="font-serif text-xl leading-tight text-primary-foreground">{title}</h3>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-primary-foreground/80">{text}</p>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
