import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { createBooking } from "@/lib/salon.functions";
import { bookingSchema, type BookingInput } from "@/lib/schemas";
import { MENU, SALON, TIMES } from "@/lib/site";
import { Field, inputCls } from "@/components/site/Field";
import { StarMark } from "@/components/site/Logo";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book an Appointment · Get Nailed Beauty Spa" },
      { name: "description", content: "Request your manicure, pedicure or waxing appointment online at Get Nailed Beauty Spa in Parker, CO." },
      { property: "og:title", content: "Book · Get Nailed Beauty Spa" },
      { property: "og:description", content: "Request your appointment online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BookPage,
});

const EMPTY: BookingInput = { name: "", phone: "", email: "", service: "", date: "", time: "", notes: "" };

function BookPage() {
  const [form, setForm] = useState<BookingInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingInput, string>>>({});
  const [done, setDone] = useState(false);
  const save = useServerFn(createBooking);
  const m = useMutation({
    mutationFn: save,
    onSuccess: () => setDone(true),
    onError: (e) => toast.error(e instanceof Error ? e.message : "Something went wrong"),
  });
  const set = (k: keyof BookingInput) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  function submit(e: FormEvent) {
    e.preventDefault();
    const r = bookingSchema.safeParse(form);
    if (!r.success) {
      const errs: Partial<Record<keyof BookingInput, string>> = {};
      for (const i of r.error.issues) { const k = i.path[0] as keyof BookingInput; errs[k] ??= i.message; }
      setErrors(errs);
      return;
    }
    setErrors({});
    m.mutate({ data: r.data });
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-5 py-32 text-center">
        <StarMark className="mx-auto h-14 w-14 text-primary" />
        <h1 className="mt-6 font-display text-4xl tracking-[0.05em] text-primary">Request received</h1>
        <p className="mt-4 font-serif text-xl italic">Thank you, {form.name}. We'll call you shortly to confirm your {form.service} on {form.date} at {form.time}.</p>
        <button onClick={() => { setForm(EMPTY); setDone(false); }} className="eyebrow mt-10 border border-primary px-8 py-3 text-primary hover:bg-primary hover:text-primary-foreground">Book another</button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-[1fr_320px]">
      <div>
        <p className="eyebrow text-muted-foreground">Appointments</p>
        <h1 className="mt-4 font-display text-5xl tracking-[0.06em] text-primary">Book your visit</h1>
        <form onSubmit={submit} noValidate className="mt-10 grid gap-6 sm:grid-cols-2">
          <Field label="Full name" error={errors.name}><input className={inputCls} value={form.name} onChange={set("name")} autoComplete="name" /></Field>
          <Field label="Phone" error={errors.phone}><input className={inputCls} type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" /></Field>
          <div className="sm:col-span-2"><Field label="Email (optional)" error={errors.email}><input className={inputCls} type="email" value={form.email} onChange={set("email")} autoComplete="email" /></Field></div>
          <div className="sm:col-span-2">
            <Field label="Service" error={errors.service}>
              <select className={inputCls} value={form.service} onChange={set("service")}>
                <option value="">Choose a service…</option>
                {MENU.map((c) => (
                  <optgroup key={c.category} label={c.category}>
                    {c.items.map((s) => <option key={s.name} value={s.name}>{s.name} — {s.price}</option>)}
                  </optgroup>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Date" error={errors.date}><input className={inputCls} type="date" value={form.date} onChange={set("date")} /></Field>
          <Field label="Time" error={errors.time}>
            <select className={inputCls} value={form.time} onChange={set("time")}>
              <option value="">Choose a time…</option>
              {TIMES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <div className="sm:col-span-2"><Field label="Notes (optional)"><textarea className={inputCls} rows={3} value={form.notes} onChange={set("notes")} placeholder="Preferred technician, nail art ideas…" /></Field></div>
          <button type="submit" disabled={m.isPending} className="eyebrow bg-primary px-10 py-4 text-primary-foreground transition-colors hover:bg-deep disabled:opacity-60 sm:col-span-2 sm:justify-self-start">
            {m.isPending ? "Sending…" : "Request appointment"}
          </button>
        </form>
      </div>
      <aside className="h-fit bg-deep p-8 text-primary-foreground">
        <p className="eyebrow text-accent">Hours</p>
        <ul className="mt-4 space-y-2">{SALON.hours.map((h) => <li key={h.days} className="flex justify-between gap-3"><span>{h.days}</span><span className="opacity-80">{h.time}</span></li>)}</ul>
        <p className="eyebrow mt-8 text-accent">Prefer to call?</p>
        <a href={SALON.phoneHref} className="mt-3 block font-display text-2xl tracking-wider hover:text-accent">{SALON.phone}</a>
        <p className="mt-6 text-sm opacity-75">Requests are confirmed by phone. Walk-ins welcome when chairs are free.</p>
      </aside>
    </div>
  );
}
