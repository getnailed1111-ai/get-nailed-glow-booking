import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Check, ChevronLeft } from "lucide-react";
import { createBooking, getFullSlots } from "@/lib/salon.functions";
import { bookingSchema } from "@/lib/schemas";
import { MENU, SALON, type Service } from "@/lib/site";
import { slotMinutes, slotsFor, toISODate } from "@/lib/slots";
import { Field, inputCls } from "@/components/site/Field";
import { StarMark } from "@/components/site/Logo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book an Appointment · Get Nailed Beauty Spa" },
      { name: "description", content: "Choose your service, day and time online at Get Nailed Beauty Spa in Parker, CO." },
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

function findService(name?: string) {
  if (!name) return null;
  for (const c of MENU) { const s = c.items.find((i) => i.name === name); if (s) return { cat: c.category, s }; }
  return null;
}

const STEPS = ["Service", "Day & time", "Your details"] as const;

function BookPage() {
  const { service: preset } = Route.useSearch();
  const initial = findService(preset);
  const [step, setStep] = useState(initial ? 1 : 0);
  const [cat, setCat] = useState(initial?.cat ?? MENU[0]?.category ?? "");
  const [service, setService] = useState<Service | null>(initial?.s ?? null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [info, setInfo] = useState({ name: "", phone: "", email: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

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
    return slotsFor(date).map((t) => ({ t, off: (isToday && slotMinutes(t) < nowMin) || (full.data ?? []).includes(t) }));
  }, [date, now, full.data]);

  const save = useServerFn(createBooking);
  const m = useMutation({
    mutationFn: save,
    onSuccess: () => setDone(true),
    onError: (e) => { toast.error(e instanceof Error ? e.message : "Something went wrong"); void full.refetch(); },
  });

  function submit(e: FormEvent) {
    e.preventDefault();
    const r = bookingSchema.safeParse({ ...info, service: service?.name ?? "", date, time });
    if (!r.success) { const errs: Record<string, string> = {}; for (const i of r.error.issues) errs[String(i.path[0])] ??= i.message; setErrors(errs); return; }
    setErrors({});
    m.mutate({ data: r.data });
  }

  const prettyDate = date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : "";

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-5 py-32 text-center">
        <StarMark className="mx-auto h-16 w-16 text-primary motion-safe:animate-[spin_20s_linear_infinite]" />
        <h1 className="mt-6 font-display text-4xl tracking-[0.05em] text-primary">You're booked in</h1>
        <p className="mt-4 font-serif text-xl italic">Thank you, {info.name}. Your {service?.name} is requested for {prettyDate} at {time}. We'll call {info.phone} to confirm.</p>
        <button onClick={() => { setDone(false); setStep(0); setService(null); setDate(""); setTime(""); }} className="eyebrow mt-10 border border-primary px-8 py-3 text-primary hover:bg-primary hover:text-primary-foreground">Book another</button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0">
        <p className="eyebrow text-muted-foreground">Appointments</p>
        <h1 className="mt-3 font-display text-4xl tracking-[0.06em] text-primary md:text-5xl">Book your visit</h1>

        <ol className="mt-8 grid grid-cols-3 gap-2">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button type="button" disabled={i > step} onClick={() => setStep(i)} className={cn("w-full border-t-2 pt-3 text-left transition-colors", i <= step ? "border-primary text-primary" : "border-border text-muted-foreground")}>
                <span className="eyebrow">{String(i + 1).padStart(2, "0")} · {s}</span>
              </button>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <section className="mt-10">
            <div className="flex flex-wrap gap-2" role="tablist">
              {MENU.map((c) => (
                <button key={c.category} role="tab" aria-selected={cat === c.category} onClick={() => setCat(c.category)} className={cn("eyebrow border px-4 py-2 transition-colors", cat === c.category ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>{c.category}</button>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {MENU.find((c) => c.category === cat)?.items.map((s) => {
                const sel = service?.name === s.name;
                return (
                  <button key={s.name} type="button" onClick={() => { setService(s); setStep(1); }} aria-pressed={sel} className={cn("group relative border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md", sel ? "border-primary ring-1 ring-primary" : "border-border")}>
                    <span className="flex items-baseline justify-between gap-3"><span className="font-serif text-xl">{s.name}</span><span className="font-display text-xl text-primary">{s.price}</span></span>
                    {s.note && <span className="mt-1 block text-sm text-muted-foreground">{s.note}</span>}
                    <span className="eyebrow mt-3 block text-muted-foreground/80">{s.duration}</span>
                    {sel && <Check className="absolute right-3 top-3 h-4 w-4 text-primary" />}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {step === 1 && (
          <section className="mt-10">
            <p className="eyebrow text-muted-foreground">Choose a day</p>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {days.map((d) => {
                const iso = toISODate(d); const sel = iso === date;
                return (
                  <button key={iso} type="button" onClick={() => { setDate(iso); setTime(""); }} aria-pressed={sel} aria-label={d.toDateString()} className={cn("flex w-16 shrink-0 flex-col items-center border py-3 transition-colors", sel ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary")}>
                    <span className="eyebrow text-[0.6rem]">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                    <span className="mt-1 font-display text-2xl">{d.getDate()}</span>
                    <span className="text-[0.65rem] opacity-70">{d.toLocaleDateString("en-US", { month: "short" })}</span>
                  </button>
                );
              })}
            </div>
            {date && (
              <>
                <p className="eyebrow mt-8 text-muted-foreground">Available times · {prettyDate}</p>
                {slots.every((s) => s.off) && !full.isLoading ? (
                  <p className="mt-4 font-serif text-lg italic">No times left this day — please choose another.</p>
                ) : (
                  <div className={cn("mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5", full.isLoading && "opacity-50")}>
                    {slots.map(({ t, off }) => (
                      <button key={t} type="button" disabled={off} onClick={() => { setTime(t); setStep(2); }} aria-pressed={time === t} className={cn("border py-3 text-sm transition-colors", time === t ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary", off && "cursor-not-allowed line-through opacity-40 hover:border-border")}>{t}</button>
                    ))}
                  </div>
                )}
              </>
            )}
            <button type="button" onClick={() => setStep(0)} className="eyebrow mt-8 inline-flex items-center gap-1 text-muted-foreground hover:text-primary"><ChevronLeft className="h-3 w-3" /> Change service</button>
          </section>
        )}

        {step === 2 && (
          <form onSubmit={submit} noValidate className="mt-10 grid gap-6 sm:grid-cols-2">
            <Field label="Full name" error={errors["name"]}><input className={inputCls} value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} autoComplete="name" /></Field>
            <Field label="Phone" error={errors["phone"]}><input className={inputCls} type="tel" value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} autoComplete="tel" /></Field>
            <div className="sm:col-span-2"><Field label="Email (optional)" error={errors["email"]}><input className={inputCls} type="email" value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} autoComplete="email" /></Field></div>
            <div className="sm:col-span-2"><Field label="Notes (optional)"><textarea className={inputCls} rows={3} value={info.notes} onChange={(e) => setInfo({ ...info, notes: e.target.value })} placeholder="Preferred technician, nail art ideas…" /></Field></div>
            <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
              <button type="submit" disabled={m.isPending} className="eyebrow bg-primary px-10 py-4 text-primary-foreground transition-colors hover:bg-deep disabled:opacity-60">{m.isPending ? "Sending…" : "Confirm booking"}</button>
              <button type="button" onClick={() => setStep(1)} className="eyebrow inline-flex items-center gap-1 text-muted-foreground hover:text-primary"><ChevronLeft className="h-3 w-3" /> Change time</button>
            </div>
          </form>
        )}
      </div>

      <aside className="h-fit bg-deep p-8 text-primary-foreground lg:sticky lg:top-28">
        <p className="eyebrow text-accent">Your appointment</p>
        <dl className="mt-6 space-y-4">
          <div><dt className="eyebrow opacity-60">Service</dt><dd className="mt-1 font-serif text-xl">{service ? `${service.name} · ${service.price}` : "—"}</dd></div>
          <div><dt className="eyebrow opacity-60">Day</dt><dd className="mt-1 font-serif text-xl">{prettyDate || "—"}</dd></div>
          <div><dt className="eyebrow opacity-60">Time</dt><dd className="mt-1 font-serif text-xl">{time || "—"}</dd></div>
        </dl>
        <div className="mt-8 border-t border-primary-foreground/15 pt-6 text-sm opacity-80">
          Prefer to call? <a href={SALON.phoneHref} className="underline hover:text-accent">{SALON.phone}</a>
        </div>
      </aside>
    </div>
  );
}
