import type { ReactNode } from "react";

export const inputCls = "mt-2 w-full border border-input bg-card px-4 py-3 font-sans text-base font-light outline-hidden transition-colors focus:border-primary";

export function Field({ label, error, children }: { label: string; error?: string | undefined; children: ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-destructive">{error}</span>}
    </label>
  );
}
