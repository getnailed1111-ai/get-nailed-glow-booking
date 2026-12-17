import { canonical } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ArrowRight, CalendarDays, Check, ChevronLeft, Clock3, Phone, Sparkles } from "lucide-react";
import { createBooking, getFullSlots } from "@/lib/salon.functions";
import { bookingSchema } from "@/lib/schemas";
import { SALON, type Service } from "@/lib/site";
import type { MenuCategory } from "@/lib/content";
import { useSiteContent } from "@/hooks/use-site-content";
import { slotMinutes, slotsFor, toISODate } from "@/lib/slots";
import { Field, inputCls, focusFirstError } from "@/components/site/Field";
import { StarMark } from "@/components/site/Logo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import bookingPhoto from "@/assets/real-pedicure-lounge.jpg";

export const Route = createFileRoute("/book")({
  head: () => ({
    links: canonical("/book").links,
    meta: [
      ...canonical("/book").meta,
      { title: "Book a Nail Appointment in Parker, CO · Get Nailed" },
      { name: "description", content: "Book a manicure, spa pedicure or waxing online at Get Nailed Beauty Spa in Parker, CO. Choose your service, day and time in under a minute." },
      { property: "og:title", content: "Book · Get Nailed Beauty Spa" },
      { property: "og:description", content: "Choose your service, day and time online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { service?: string } =>
    typeof search["service"] === "string" ? { service: search["service"] } : {},
  component: BookPage,
});

function findService(menu: MenuCategory[], name?: string) {
  if (!name) return null;
  for (const c of menu) { const s = c.items.find((i) => i.name === name); if (s) return { cat: c.category, s }; }
  return null;
}

const STEPS = ["Service", "Day & time", "Your details"] as const;

function BookPage() {
  const { service: preset } = Route.useSearch();
  const { menu, hours } = useSiteContent();
  const initial = findService(menu, preset);
  const [step, setStep] = useState(initial ? 1 : 0);
  const [cat, setCat] = useState(initial?.cat ?? menu[0]?.category ?? "");
  const [service, setService] = useState<Service | null>(initial?.s ?? null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [info, setInfo] = useState({ name: "", phone: "", email: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const bookingStarted = useRef(false);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  useEffect(() => {
    if (done) window.scrollTo({ top: 0, behavior: "instant" });
  }, [done]);

  const days = useMemo(() => {
    if (!now) return [];
    return Array.from({ length: 21 }, (_, i) => { const d = new Date(now); d.setDate(d.getDate() + i); return d; });
  }, [now]);

  const fetchFull = useServerFn(getFullSlots);
  const full = useQuery({ queryKey: ["full-slots", date], queryFn: () => fetchFull({ data: { date } }), enabled: !!date });

  const slots = useMemo(() => {
    if (!date || !now) return [];
    const isToday = date === toISODate(now);
    const nowMin = now.getHours() * 60 + now.getMinutes() + 30;
    return slotsFor(date, hours).map((t) => ({ t, off: (isToday && slotMinutes(t) < nowMin) || (full.data ?? []).includes(t) }));
  }, [date, now, full.data, hours]);

  const save = useServerFn(createBooking);
  const m = useMutation({
    mutationFn: save,
    onSuccess: () => {
      window.__lovableEvents?.track?.("project.booking_completed", { service_name: service?.name ?? "Unspecified" });
      setDone(true);
    },
    onError: (e) => { toast.error(e instanceof Error ? e.message : "Something went wrong"); void full.refetch(); },
  });

  function submit(e: FormEvent) {
    e.preventDefault();
    const r = bookingSchema.safeParse({ ...info, service: service?.name ?? "", date, time });
    if (!r.success) { const errs: Record<string, string> = {}; for (const i of r.error.issues) errs[String(i.path[0])] ??= i.message; setErrors(errs); focusFirstError(e.currentTarget as HTMLFormElement); return; }
    setErrors({});
    m.mutate({ data: r.data });
  }

  const prettyDate = date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : "";

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center sm:py-28">
        <StarMark className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-6 font-display text-4xl text-primary">You're booked in</h1>
        <p className="mt-4 font-serif text-xl">Thank you, {info.name}. Your {service?.name} is requested for {prettyDate} at {time}. We'll call {info.phone} to confirm.</p>
        <Button className="mt-8 min-h-12 px-8" onClick={() => { bookingStarted.current = false; setDone(false); setStep(0); setService(null); setDate(""); setTime(""); }}>Book another</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
      <div className="mb-8 border-b border-border pb-8 sm:mb-10">
        <p className="eyebrow text-muted-foreground">Appointments</p>
        <h1 className="mt-3 font-display text-4xl text-primary sm:text-6xl">A little time for you.</h1>
        <p className="mt-3 font-serif text-xl text-muted-foreground">Book your visit at Get Nailed Beauty Spa.</p>
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
      <div className="min-w-0">

        <ol className="grid grid-cols-3 gap-3">
          {STEPS.map((s, i) => (
            <li key={s}>
              <Button variant="ghost" type="button" disabled={i > step} onClick={() => setStep(i)} className={cn("h-auto min-h-16 w-full flex-col items-start justify-start gap-2 whitespace-normal rounded-none border-t-2 px-0 py-3 text-left transition-colors hover:bg-transparent", i <= step ? "border-primary text-primary" : "border-border text-muted-foreground")}>
                <span className="flex items-center gap-2 text-xs">{i < step ? <Check className="h-4 w-4" /> : String(i + 1).padStart(2, "0")}</span><span className="text-sm font-medium">{s}</span>
              </Button>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <section className="mt-7 sm:mt-9">
            <h2 className="mb-5 font-serif text-2xl text-primary">What would you love today?</h2>
            <div className="flex gap-2 overflow-x-auto pb-3" role="group" aria-label="Service categories">
              {menu.map((c) => (
                <Button variant="ghost" key={c.category} aria-pressed={cat === c.category} onClick={() => setCat(c.category)} className={cn("h-11 shrink-0 rounded-sm border px-4 text-sm font-normal transition-colors", cat === c.category ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>{c.category}</Button>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {menu.find((c) => c.category === cat)?.items.map((s) => {
                const sel = service?.name === s.name;
                return (
                  <Button variant="ghost" key={s.name} type="button" onClick={() => {
                    if (!bookingStarted.current) {
                      bookingStarted.current = true;
                      window.__lovableEvents?.track?.("project.booking_started", { service_name: s.name, entry_point: "service_picker" });
                    }
                    setService(s);
                    setStep(1);
                  }} aria-pressed={sel} className={cn("group relative block h-full min-h-36 whitespace-normal rounded-sm border bg-card p-5 text-left font-normal press hover:border-primary hover:bg-secondary/40", sel ? "border-primary ring-1 ring-primary" : "border-border")}>
                    <span className="flex items-start justify-between gap-3"><span className="font-serif text-xl">{s.name}</span><span className="shrink-0 text-base font-medium text-primary">{s.price}</span></span>
                    {s.note && <span className="mt-1 block text-sm text-muted-foreground">{s.note}</span>}
                    <span className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />{s.duration}</span><ArrowRight className="h-4 w-4" /></span>
                    {sel && <Check className="absolute right-3 top-3 h-4 w-4 text-primary" />}
                  </Button>
                );
              })}
            </div>
          </section>
        )}

        {step === 1 && (
          <section className="mt-7 sm:mt-9">
            <p className="font-serif text-2xl text-primary">Choose a day</p>
            <div className="mt-5 flex gap-2 overflow-x-auto pb-3">
              {days.map((d) => {
                const iso = toISODate(d); const sel = iso === date;
                return (
                  <Button variant="ghost" key={iso} type="button" onClick={() => {
                    if (!bookingStarted.current) {
                      bookingStarted.current = true;
                      window.__lovableEvents?.track?.("project.booking_started", { service_name: service?.name ?? "Unspecified", entry_point: "preselected_service" });
                    }
                    setDate(iso);
                    setTime("");
                  }} aria-pressed={sel} aria-label={d.toDateString()} className={cn("flex h-auto w-[72px] shrink-0 flex-col items-center gap-0 rounded-sm border px-2 py-4 font-normal press", sel ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary")}>
                    <span className="text-xs">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                    <span className="mt-1 font-display text-2xl">{d.getDate()}</span>
                    <span className="text-xs opacity-70">{d.toLocaleDateString("en-US", { month: "short" })}</span>
                  </Button>
                );
              })}
            </div>
            {date && (
              <>
                <p className="mt-6 text-sm text-muted-foreground">Available times · {prettyDate}</p>
                {slots.every((s) => s.off) && !full.isLoading ? (
                  <p className="mt-4 font-serif text-lg">No times left this day — please choose another.</p>
                ) : (
                  <div className={cn("mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5", full.isLoading && "opacity-50")}>
                    {slots.map(({ t, off }) => (
                      <Button variant="ghost" key={t} type="button" disabled={off} onClick={() => { setTime(t); setStep(2); }} aria-pressed={time === t} className={cn("h-12 rounded-sm border px-2 text-sm font-normal press", time === t ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary", off && "cursor-not-allowed line-through opacity-40 hover:border-border")}>{t}</Button>
                    ))}
                  </div>
                )}
              </>
            )}
            <Button variant="ghost" type="button" onClick={() => setStep(0)} className="mt-6 h-11 px-0 text-muted-foreground hover:bg-transparent hover:text-primary"><ChevronLeft className="h-3 w-3" /> Change service</Button>
          </section>
        )}

        {step === 2 && (
          <form onSubmit={submit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><h2 className="font-serif text-2xl text-primary">Your details</h2><p className="mt-2 text-sm text-muted-foreground">We’ll call you to confirm your appointment.</p></div>
            <Field label="Full name" error={errors["name"]}><input className={cn(inputCls, "rounded-sm focus-visible:ring-2 focus-visible:ring-ring/40")} value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} autoComplete="name" /></Field>
            <Field label="Phone" error={errors["phone"]}><input className={cn(inputCls, "rounded-sm focus-visible:ring-2 focus-visible:ring-ring/40")} type="tel" value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} autoComplete="tel" /></Field>
            <div className="sm:col-span-2"><Field label="Email (optional)" error={errors["email"]}><input className={cn(inputCls, "rounded-sm focus-visible:ring-2 focus-visible:ring-ring/40")} type="email" value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} autoComplete="email" /></Field></div>
            <div className="sm:col-span-2"><Field label="Notes (optional)"><textarea className={cn(inputCls, "rounded-sm focus-visible:ring-2 focus-visible:ring-ring/40")} rows={3} value={info.notes} onChange={(e) => setInfo({ ...info, notes: e.target.value })} placeholder="Preferred technician, nail art ideas…" /></Field></div>
            <div className="flex flex-col items-stretch gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:gap-5">
              <Button type="submit" disabled={m.isPending} className="min-h-12 rounded-sm px-8">{m.isPending ? "Sending…" : "Confirm booking"}<ArrowRight /></Button>
              <Button variant="ghost" type="button" onClick={() => setStep(1)} className="h-12 text-muted-foreground"><ChevronLeft className="h-3 w-3" /> Change time</Button>
            </div>
          </form>
        )}
      </div>

      <aside className="overflow-hidden rounded-sm border border-border bg-card lg:sticky lg:top-28">
        <div className="relative h-44 overflow-hidden">
          <img src={bookingPhoto} alt="Our pedicure room with white leather chairs, crystal pendants and mirrored walls" className="h-full w-full object-cover object-center" />
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between"><h2 className="font-serif text-2xl text-primary">Your appointment</h2><Sparkles className="h-5 w-5 text-primary" /></div>
          <dl className="mt-5 divide-y divide-border">
            <div className="pb-4"><dt className="text-xs text-muted-foreground">Service</dt><dd className="mt-1 font-serif text-xl">{service?.name || "Choose your treatment"}</dd>{service && <dd className="mt-2 flex items-center justify-between text-sm text-muted-foreground"><span>{service.duration}</span><span className="font-medium text-primary">{service.price}</span></dd>}</div>
            <div className="flex items-start gap-3 py-4"><CalendarDays className="mt-1 h-4 w-4 text-muted-foreground" /><div><dt className="text-xs text-muted-foreground">Day</dt><dd className="mt-1 text-sm">{prettyDate || "Choose a day"}</dd></div></div>
            <div className="flex items-start gap-3 py-4"><Clock3 className="mt-1 h-4 w-4 text-muted-foreground" /><div><dt className="text-xs text-muted-foreground">Time</dt><dd className="mt-1 text-sm">{time || "Choose a time"}</dd></div></div>
          </dl>
          <div className="border-t border-border pt-4"><p className="text-xs text-muted-foreground">Prefer to book by phone?</p><Button asChild variant="link" className="mt-1 h-11 px-0"><a href={SALON.phoneHref}><Phone />{SALON.phone}</a></Button></div>
        </div>
      </aside>
      </div>
    </div>
  );
}
