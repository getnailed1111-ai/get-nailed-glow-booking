import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { CalendarDays, Check, ListOrdered, LogOut, Phone, Plus, Undo2, Users, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { addVisit, amIAdmin, listBookings, setBookingStatus, type STATUSES } from "@/lib/admin.functions";
import { summarizeClients, type BookingRow } from "@/lib/clients";
import { allServices } from "@/lib/content";
import { useSiteContent } from "@/hooks/use-site-content";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { slotMinutes, toISODate } from "@/lib/slots";
import { Field, inputCls } from "@/components/site/Field";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Dashboard · Get Nailed Beauty Spa" },
      { name: "description", content: "Salon appointments dashboard." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Dashboard" },
      { property: "og:description", content: "Salon appointments dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

// Same day: earliest time first. Walk-ins without a time sort to the top of their day.
const byTime = (a: BookingRow, b: BookingRow) => slotMinutes(a.booking_time) - slotMinutes(b.booking_time);

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-accent/30 text-accent-foreground",
  confirmed: "bg-primary text-primary-foreground",
  completed: "bg-secondary text-primary",
  cancelled: "bg-muted text-muted-foreground line-through",
  "no-show": "bg-destructive/15 text-destructive",
};

function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const checkAdmin = useServerFn(amIAdmin);
  const fetchBookings = useServerFn(listBookings);
  const admin = useQuery({ queryKey: ["am-admin"], queryFn: () => checkAdmin() });
  const bookingsQ = queryOptions({ queryKey: ["admin-bookings"], queryFn: () => fetchBookings(), enabled: !!admin.data?.admin });
  const bookings = useQuery(bookingsQ);
  const [tab, setTab] = useState<"upcoming" | "all" | "clients" | "content">("upcoming");
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);

  async function signOut() {
    await qc.cancelQueries(); qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  if (admin.isLoading) return <p className="p-20 text-center text-muted-foreground">Loading…</p>;
  if (!admin.data?.admin) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <h1 className="font-display text-3xl text-primary">Owner access only</h1>
        <p className="mt-3 text-muted-foreground">This account isn't the salon owner's.</p>
        <button onClick={signOut} className="eyebrow mt-6 text-primary underline">Sign out</button>
      </div>
    );
  }

  const rows = bookings.data ?? [];
  const today = toISODate(new Date());
  const q = search.trim().toLowerCase();
  const match = (r: BookingRow) => !q || r.name.toLowerCase().includes(q) || r.phone.includes(q);
  const upcoming = rows.filter((r) => r.booking_date >= today && (r.status === "pending" || r.status === "confirmed") && match(r))
    .sort((a, b) => a.booking_date.localeCompare(b.booking_date) || byTime(a, b));
  const todayCount = rows.filter((r) => r.booking_date === today && r.status !== "cancelled").length;
  const pendingCount = rows.filter((r) => r.status === "pending").length;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0"><p className="eyebrow text-muted-foreground">Owner dashboard</p><h1 className="mt-2 font-display text-4xl tracking-[0.05em] text-primary">Appointments</h1></div>
        <button onClick={signOut} className="eyebrow inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-primary"><LogOut className="h-3.5 w-3.5" />Sign out</button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Today" value={todayCount} />
        <Stat label="Waiting to confirm" value={pendingCount} />
        <Stat label="Clients" value={summarizeClients(rows).length} />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-2">
        {([["upcoming", "Upcoming", CalendarDays], ["all", "All appointments", CalendarDays], ["clients", "Clients", Users], ["content", "Menu & hours", ListOrdered]] as const).map(([k, l, Icon]) => (
          <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={cn("eyebrow inline-flex min-h-11 items-center gap-2 border px-4 py-2", tab === k ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}><Icon className="h-3.5 w-3.5" />{l}</button>
        ))}
        <input placeholder="Search name or phone" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search name or phone" className="ml-auto min-h-11 w-full border border-input bg-card px-4 py-2 text-sm sm:w-64" />
        <button onClick={() => setAdding((v) => !v)} className="eyebrow inline-flex min-h-11 items-center gap-2 bg-accent px-4 py-2 text-accent-foreground"><Plus className="h-3.5 w-3.5" />Add walk-in visit</button>
      </div>

      {adding && <AddVisitForm onDone={() => setAdding(false)} />}

      {bookings.isLoading ? <p className="mt-10 text-muted-foreground">Loading appointments…</p> : (
        <div className="mt-6">
          {tab === "upcoming" && <BookingList rows={upcoming} empty="No upcoming appointments." />}
          {tab === "all" && <BookingList rows={rows.filter(match).sort((a, b) => b.booking_date.localeCompare(a.booking_date) || byTime(a, b))} empty="No appointments yet." />}
          {tab === "clients" && <ClientList rows={rows} search={q} />}
          {tab === "content" && <ContentEditor />}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return <div className="border border-border bg-card p-6"><p className="eyebrow text-muted-foreground">{label}</p><p className="mt-2 font-display text-4xl text-primary">{value}</p></div>;
}

function BookingList({ rows, empty }: { rows: BookingRow[]; empty: string }) {
  const qc = useQueryClient();
  const update = useServerFn(setBookingStatus);
  const m = useMutation({
    mutationFn: update,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-bookings"] }),
    onError: (e) => toast.error(e instanceof Error ? e.message : "Update failed"),
  });
  if (rows.length === 0) return <p className="py-10 font-serif text-lg text-muted-foreground">{empty}</p>;
  const LABEL = { confirmed: "Confirmed", completed: "Marked as visited", cancelled: "Cancelled", "no-show": "Marked as no-show" } as const;
  const set = (r: BookingRow, status: keyof typeof LABEL) => m.mutate({ data: { id: r.id, status } }, {
    // A mis-tap is easy on a phone: every change can be taken back from the toast.
    onSuccess: () => toast(`${LABEL[status]}: ${r.name}`, { action: { label: "Undo", onClick: () => m.mutate({ data: { id: r.id, status: r.status as (typeof STATUSES)[number] } }) } }),
  });
  return (
    <ul className="divide-y divide-border border-y border-border">
      {rows.map((r) => (
        <li key={r.id} className="grid gap-4 py-5 md:grid-cols-[140px_minmax(0,1fr)_auto] md:items-center">
          <div><p className="font-display text-xl text-primary">{new Date(`${r.booking_date}T12:00:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</p><p className="text-sm text-muted-foreground">{r.booking_time}</p></div>
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2"><span className="font-serif text-xl">{r.name}</span><span className={cn("eyebrow px-2 py-0.5 text-xs", STATUS_STYLE[r.status])}>{r.status}</span></p>
            <p className="text-sm text-muted-foreground">{r.service}</p>
            <a href={`tel:${r.phone}`} className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm text-primary"><Phone className="h-3 w-3" />{r.phone}</a>
            {r.notes && <p className="mt-1 text-sm text-foreground/70">“{r.notes}”</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            {r.status === "pending" && <Action onClick={() => set(r, "confirmed")} primary><Check className="h-3.5 w-3.5" />Confirm</Action>}
            {(r.status === "pending" || r.status === "confirmed") && <>
              <Action onClick={() => set(r, "completed")}><Check className="h-3.5 w-3.5" />Visited</Action>
              <Action onClick={() => set(r, "no-show")}>No-show</Action>
              <Action onClick={() => set(r, "cancelled")}><X className="h-3.5 w-3.5" />Cancel</Action>
            </>}
            {(r.status === "cancelled" || r.status === "no-show") && <Action onClick={() => set(r, "confirmed")}><Undo2 className="h-3.5 w-3.5" />Restore</Action>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Action({ children, onClick, primary }: { children: React.ReactNode; onClick: () => void; primary?: boolean }) {
  return <button onClick={onClick} className={cn("eyebrow inline-flex min-h-11 items-center gap-1 border px-4 py-2 press", primary ? "border-primary bg-primary text-primary-foreground hover:bg-deep" : "border-border hover:border-primary hover:text-primary")}>{children}</button>;
}

function ClientList({ rows, search }: { rows: BookingRow[]; search: string }) {
  const clients = useMemo(() => summarizeClients(rows), [rows]);
  const [open, setOpen] = useState<string | null>(null);
  const list = clients.filter((c) => !search || c.name.toLowerCase().includes(search) || c.phone.includes(search));
  if (list.length === 0) return <p className="py-10 font-serif text-lg text-muted-foreground">No clients yet. Mark appointments as "Visited" to build each client's history.</p>;
  return (
    <ul className="divide-y divide-border border-y border-border">
      {list.map((c) => {
        const history = rows.filter((r) => r.phone.replace(/\D/g, "").slice(-10) === c.key && r.status === "completed").sort((a, b) => b.booking_date.localeCompare(a.booking_date));
        return (
          <li key={c.key} className="py-5">
            <button onClick={() => setOpen(open === c.key ? null : c.key)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 text-left">
              <span className="min-w-0"><span className="block font-serif text-xl">{c.name}</span><span className="text-sm text-muted-foreground">{c.phone}{c.lastVisit && ` · last visit ${c.lastVisit}`}</span></span>
              <span className="text-right"><span className="block font-display text-2xl text-primary">{c.visits}</span><span className="eyebrow text-xs text-muted-foreground">visits</span></span>
            </button>
            {open === c.key && (
              <ul className="mt-4 space-y-1 border-l-2 border-accent pl-4 text-sm">
                {history.length === 0 ? <li className="text-muted-foreground">No completed visits yet ({c.upcoming} upcoming).</li> :
                  history.map((h) => <li key={h.id}><span className="text-primary">{h.booking_date}</span> · {h.service}{h.notes && <span className="text-muted-foreground"> — {h.notes}</span>}</li>)}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function AddVisitForm({ onDone }: { onDone: () => void }) {
  const qc = useQueryClient();
  const save = useServerFn(addVisit);
  const services = allServices(useSiteContent().menu);
  const [f, setF] = useState({ name: "", phone: "", service: services[0] ?? "", date: toISODate(new Date()), time: "", notes: "" });
  const m = useMutation({
    mutationFn: save,
    onSuccess: () => { toast.success("Visit saved"); qc.invalidateQueries({ queryKey: ["admin-bookings"] }); onDone(); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not save"),
  });
  function submit(e: FormEvent) { e.preventDefault(); m.mutate({ data: { ...f, time: f.time || "walk-in" } }); }
  return (
    <form onSubmit={submit} className="mt-6 grid gap-4 border border-border bg-card p-6 sm:grid-cols-3">
      <Field label="Client name"><input required className={inputCls} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
      <Field label="Phone"><input required minLength={7} className={inputCls} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></Field>
      <Field label="Service"><select className={inputCls} value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })}>{services.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field label="Date"><input type="date" required className={inputCls} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
      <Field label="Time (optional)"><input className={inputCls} value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} placeholder="2:00pm" /></Field>
      <Field label="Notes (optional)"><input className={inputCls} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} placeholder="Color used, preferences…" /></Field>
      <button disabled={m.isPending} className="eyebrow press bg-primary px-6 py-3 text-primary-foreground hover:bg-deep disabled:opacity-60 sm:col-span-3 sm:justify-self-start">{m.isPending ? "Saving…" : "Save visit"}</button>
    </form>
  );
}
