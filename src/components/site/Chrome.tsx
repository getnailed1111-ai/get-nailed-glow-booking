import { Link } from "@tanstack/react-router";
import { Wordmark } from "./Logo";
import { SALON } from "@/lib/site";
import { useSiteContent } from "@/hooks/use-site-content";
import { hoursLines } from "@/lib/content";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Spa Menu" },
  { to: "/reviews", label: "Reviews" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-5 sm:py-4 md:flex md:justify-between">
        <Link to="/" aria-label="Get Nailed Beauty Spa home" className="inline-flex min-h-11 items-center"><Wordmark /></Link>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="eyebrow inline-flex min-h-11 items-center text-foreground/70 transition-colors hover:text-primary" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/book" className="eyebrow inline-flex min-h-11 shrink-0 items-center justify-center bg-primary px-3 text-primary-foreground press hover:bg-deep sm:px-5">Book now</Link>
      </div>
      <nav className="flex justify-center gap-2 border-t border-border/60 md:hidden">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} className="eyebrow inline-flex min-h-11 items-center px-3 text-foreground/70" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>{n.label}</Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  const { hours } = useSiteContent();
  return (
    <footer className="bg-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-3">
        <div>
          <Wordmark light />
          <p className="mt-6 max-w-xs font-serif text-lg opacity-80">Life is not perfect, but your nails can be.</p>
          <div className="mt-6 flex flex-wrap gap-x-6">
            <a href={SALON.instagramUrl} target="_blank" rel="noreferrer" className="eyebrow inline-flex min-h-11 items-center hover:text-accent">Instagram ↗</a>
            <a href={SALON.facebookUrl} target="_blank" rel="noreferrer" className="eyebrow inline-flex min-h-11 items-center hover:text-accent">Facebook ↗</a>
          </div>
        </div>
        <div>
          <p className="eyebrow text-accent">Visit</p>
          <a href={SALON.mapsUrl} target="_blank" rel="noreferrer" className="mt-4 flex min-h-11 items-center hover:text-accent">{SALON.address}</a>
          <a href={SALON.phoneHref} className="mt-2 flex min-h-11 items-center hover:text-accent">{SALON.phone}</a>
          <a href={`mailto:${SALON.email}`} className="mt-2 flex min-h-11 items-center break-all hover:text-accent">{SALON.email}</a>
        </div>
        <div>
          <p className="eyebrow text-accent">Hours</p>
          <ul className="mt-4 space-y-2">
            {hoursLines(hours).map((h) => (
              <li key={h.days} className="flex justify-between gap-4 border-b border-primary-foreground/10 pb-2"><span>{h.days}</span><span className="opacity-80">{h.time}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="eyebrow border-t border-primary-foreground/10 py-6 text-center opacity-60">© Get Nailed Beauty Spa · Parker, Colorado</p>
    </footer>
  );
}
