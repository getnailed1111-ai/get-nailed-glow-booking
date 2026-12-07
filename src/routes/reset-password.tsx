import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Field, inputCls } from "@/components/site/Field";
import { StarMark } from "@/components/site/Logo";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset owner password · Get Nailed Beauty Spa" },
      { name: "description", content: "Set a new salon owner account password." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Reset owner password" },
      { property: "og:description", content: "Set a new salon owner account password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"checking" | "ready" | "invalid">("checking");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkRecoveryLink() {
      const hash = new URLSearchParams(window.location.hash.slice(1));
      if (hash.get("type") !== "recovery") {
        if (active) setStatus("invalid");
        return;
      }

      const { data, error } = await supabase.auth.getSession();
      if (active) setStatus(!error && data.session ? "ready" : "invalid");
    }

    void checkRecoveryLink();
    return () => { active = false; };
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (password !== confirmation) {
      toast.error("The passwords don't match.");
      return;
    }

    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast.success("Your password has been updated.");
      navigate({ to: "/admin" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update your password");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 py-24">
      <StarMark className="mx-auto h-12 w-12 text-primary" />
      <h1 className="mt-6 text-center font-display text-4xl tracking-[0.05em] text-primary">Choose a new password</h1>
      {status === "checking" && <p className="mt-6 text-center text-sm text-muted-foreground">Checking your reset link…</p>}
      {status === "invalid" && (
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">This reset link is invalid or has expired. Please request a new one.</p>
          <button onClick={() => navigate({ to: "/auth" })} className="eyebrow mt-6 min-h-11 border border-border px-5 text-primary hover:border-primary">
            Back to sign in
          </button>
        </div>
      )}
      {status === "ready" && (
        <>
          <p className="mt-3 text-center text-sm text-muted-foreground">Use at least 6 characters for your new owner account password.</p>
          <form onSubmit={submit} className="mt-10 space-y-5">
            <Field label="New password"><input className={inputCls} type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" /></Field>
            <Field label="Confirm new password"><input className={inputCls} type="password" required minLength={6} value={confirmation} onChange={(e) => setConfirmation(e.target.value)} autoComplete="new-password" /></Field>
            <button disabled={busy} className="eyebrow press min-h-12 w-full bg-primary py-4 text-primary-foreground hover:bg-deep disabled:opacity-60">
              {busy ? "Updating…" : "Update password"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
