import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";

export const inputCls = "mt-2 w-full border border-input bg-card px-4 py-3 font-sans text-base font-light outline-hidden transition-colors focus:border-primary";

export function Field({ label, error, children }: { label: string; error?: string | undefined; children: ReactNode }) {
  const errorId = useId();
  // Tie the error to the control so screen readers announce it with the field.
  const control = error && isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, { "aria-invalid": true, "aria-describedby": errorId })
    : children;
  return (
    <div>
      <label className="block">
        <span className="eyebrow text-muted-foreground">{label}</span>
        {control}
      </label>
      {error && <span id={errorId} className="mt-1 block text-sm text-destructive">{error}</span>}
    </div>
  );
}

/** Moves focus to the first field marked invalid after a failed submit. */
export function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}
