import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useSiteContent, siteContentQuery } from "@/hooks/use-site-content";
import { contentSchema, type SiteContent } from "@/lib/content";
import { saveSiteContent } from "@/lib/admin.functions";
import { DEFAULT_HOURS } from "@/lib/slots";
import type { Service } from "@/lib/site";
import { cn } from "@/lib/utils";

const DAYS = [[1, "Monday"], [2, "Tuesday"], [3, "Wednesday"], [4, "Thursday"], [5, "Friday"], [6, "Saturday"], [0, "Sunday"]] as const;
const toHHMM = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const toMin = (v: string) => { const [h, m] = v.split(":").map(Number); return (h ?? 0) * 60 + (m ?? 0); };
const small = "w-full border border-input bg-card px-3 py-2 text-sm font-light outline-hidden focus:border-primary min-h-11";
const iconBtn = "inline-flex min-h-11 min-w-11 items-center justify-center border border-border text-muted-foreground hover:border-primary hover:text-primary disabled:opacity-30";

function move<T>(list: T[], i: number, by: number) {
  const j = i + by; if (j < 0 || j >= list.length) return list;
  const next = [...list]; [next[i], next[j]] = [next[j]!, next[i]!]; return next;
}

/** Owner editor for the public menu, prices and opening hours. Nothing changes on the site until Save. */
export function ContentEditor() {
  const live = useSiteContent();
  const [draft, setDraft] = useState<SiteContent>(() => structuredClone(live));
  const dirty = JSON.stringify(draft) !== JSON.stringify(live);
  const qc = useQueryClient();
  const save = useServerFn(saveSiteContent);
  const m = useMutation({
    mutationFn: save,
    onSuccess: async () => { await qc.invalidateQueries({ queryKey: siteContentQuery.queryKey }); toast.success("Saved. The website shows the new menu and hours now."); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not save"),
  });

  const setMenu = (menu: SiteContent["menu"]) => setDraft({ ...draft, menu });
  const setItem = (ci: number, ii: number, patch: Partial<Service>) =>
    setMenu(draft.menu.map((c, i) => i !== ci ? c : { ...c, items: c.items.map((s, j) => j !== ii ? s : { ...s, ...patch }) }));
  const setItems = (ci: number, items: Service[]) => setMenu(draft.menu.map((c, i) => i !== ci ? c : { ...c, items }));

  function submit(e: FormEvent) {
    e.preventDefault();
    // Empty notes are stored as "no note" so the menu doesn't show a blank line.
    const clean: SiteContent = { ...draft, menu: draft.menu.map((c) => ({ ...c, items: c.items.map(({ note, ...s }) => (note?.trim() ? { ...s, note } : s)) })) };
    const check = contentSchema.safeParse(clean);
    if (!check.success) { toast.error(check.error.issues[0]?.message ?? "Please check the form"); return; }
    m.mutate({ data: clean });
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-10">
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border border-border bg-background/95 p-4 backdrop-blur">
        <p className="mr-auto text-sm text-muted-foreground">{dirty ? "You have unsaved changes." : "Changes show on the website after you save."}</p>
        <button type="button" disabled={!dirty || m.isPending} onClick={() => setDraft(structuredClone(live))} className="eyebrow min-h-11 border border-border px-4 hover:border-primary disabled:opacity-40">Discard</button>
        <button disabled={!dirty || m.isPending} className="eyebrow press min-h-11 bg-primary px-6 text-primary-foreground hover:bg-deep disabled:opacity-40">{m.isPending ? "Saving…" : "Save changes"}</button>
      </div>

      <section aria-labelledby="hours-heading">
        <h2 id="hours-heading" className="font-display text-2xl text-primary">Opening hours</h2>
        <p className="mt-1 text-sm text-muted-foreground">Online booking offers times every 30 minutes, up to one hour before closing.</p>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {DAYS.map(([d, name]) => {
            const h = draft.hours[d] ?? null;
            const setDay = (v: [number, number] | null) => setDraft({ ...draft, hours: draft.hours.map((x, i) => (i === d ? v : x)) });
            return (
              <li key={d} className="grid grid-cols-[110px_auto_minmax(0,1fr)] items-center gap-3 py-2 sm:grid-cols-[140px_120px_minmax(0,1fr)]">
                <span className="font-serif text-lg">{name}</span>
                <label className="inline-flex min-h-11 items-center gap-2 text-sm">
                  <input type="checkbox" className="h-5 w-5 accent-[var(--primary)]" checked={!!h} onChange={(e) => setDay(e.target.checked ? (DEFAULT_HOURS[d] ?? [570, 1080]) : null)} />Open
                </label>
                {h ? (
                  <span className="flex items-center gap-2">
                    <input type="time" step={1800} aria-label={`${name} opens`} className={small} value={toHHMM(h[0])} onChange={(e) => setDay([toMin(e.target.value), h[1]])} />
                    <span aria-hidden="true">–</span>
                    <input type="time" step={1800} aria-label={`${name} closes`} className={small} value={toHHMM(h[1])} onChange={(e) => setDay([h[0], toMin(e.target.value)])} />
                  </span>
                ) : <span className="text-sm text-muted-foreground">Closed</span>}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="menu-heading">
        <h2 id="menu-heading" className="font-display text-2xl text-primary">Menu and prices</h2>
        <p className="mt-1 text-sm text-muted-foreground">Write prices the way they should appear, for example $45, $20+ or +$10. The service name is also what clients pick when they book.</p>
        <div className="mt-4 space-y-8">
          {draft.menu.map((c, ci) => (
            <fieldset key={ci} className="border border-border p-4 sm:p-6">
              <legend className="sr-only">{c.category || "New category"}</legend>
              <div className="flex flex-wrap items-center gap-2">
                <input aria-label="Category name" className={cn(small, "max-w-xs font-serif text-lg")} value={c.category} onChange={(e) => setMenu(draft.menu.map((x, i) => (i === ci ? { ...x, category: e.target.value } : x)))} />
                <button type="button" aria-label={`Move ${c.category} up`} disabled={ci === 0} onClick={() => setMenu(move(draft.menu, ci, -1))} className={iconBtn}><ArrowUp className="h-4 w-4" /></button>
                <button type="button" aria-label={`Move ${c.category} down`} disabled={ci === draft.menu.length - 1} onClick={() => setMenu(move(draft.menu, ci, 1))} className={iconBtn}><ArrowDown className="h-4 w-4" /></button>
                <button type="button" onClick={() => { if (confirm(`Remove the whole "${c.category}" category?`)) setMenu(draft.menu.filter((_, i) => i !== ci)); }} className="eyebrow ml-auto inline-flex min-h-11 items-center gap-1 text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" />Remove category</button>
              </div>
              <ul className="mt-4 space-y-3">
                {c.items.map((s, ii) => (
                  <li key={ii} className="grid gap-2 border-l-2 border-accent pl-3 sm:grid-cols-[minmax(0,2fr)_110px_110px_auto]">
                    <input aria-label="Service name" placeholder="Service name" className={small} value={s.name} onChange={(e) => setItem(ci, ii, { name: e.target.value })} />
                    <input aria-label={`${s.name} price`} placeholder="$45" className={small} value={s.price} onChange={(e) => setItem(ci, ii, { price: e.target.value })} />
                    <input aria-label={`${s.name} duration`} placeholder="45 min" className={small} value={s.duration} onChange={(e) => setItem(ci, ii, { duration: e.target.value })} />
                    <span className="flex gap-1">
                      <button type="button" aria-label={`Move ${s.name} up`} disabled={ii === 0} onClick={() => setItems(ci, move(c.items, ii, -1))} className={iconBtn}><ArrowUp className="h-4 w-4" /></button>
                      <button type="button" aria-label={`Move ${s.name} down`} disabled={ii === c.items.length - 1} onClick={() => setItems(ci, move(c.items, ii, 1))} className={iconBtn}><ArrowDown className="h-4 w-4" /></button>
                      <button type="button" aria-label={`Remove ${s.name}`} onClick={() => setItems(ci, c.items.filter((_, j) => j !== ii))} className={cn(iconBtn, "hover:text-destructive")}><Trash2 className="h-4 w-4" /></button>
                    </span>
                    <input aria-label={`${s.name} description`} placeholder="Description (optional)" className={cn(small, "sm:col-span-4")} value={s.note ?? ""} onChange={(e) => setItem(ci, ii, { note: e.target.value })} />
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => setItems(ci, [...c.items, { name: "", price: "", duration: "" }])} className="eyebrow mt-4 inline-flex min-h-11 items-center gap-1 text-primary"><Plus className="h-3.5 w-3.5" />Add service</button>
            </fieldset>
          ))}
        </div>
        <button type="button" onClick={() => setMenu([...draft.menu, { category: "", items: [{ name: "", price: "", duration: "" }] }])} className="eyebrow mt-6 inline-flex min-h-11 items-center gap-2 border border-border px-4 hover:border-primary"><Plus className="h-3.5 w-3.5" />Add category</button>
      </section>
    </form>
  );
}
