import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Field, inputCls } from "@/components/site/Field";
import { StarMark } from "@/components/site/Logo";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Owner sign in · Get Nailed Beauty Spa" },
      { name: "description", content: "Salon owner sign in." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Owner sign in" },
      { property: "og:description", content: "Salon owner sign in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up" | "reset">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "in") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/admin" });
      } else if (mode === "up") {
        const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
        if (error) throw error;
        toast.success("Check your email to confirm your account, then sign in.");
        setMode("in");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast.success("If an account uses that email, a password reset link is on its way.");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Please try again");
    } finally {
      setBusy(false);
    }
  }

  const title = mode === "in" ? "Owner sign in" : mode === "up" ? "Create owner account" : "Reset your password";

  return (
    <div className="mx-auto max-w-md px-5 py-24">
      <StarMark className="mx-auto h-12 w-12 text-primary" />
      <h1 className="mt-6 text-center font-display text-4xl tracking-[0.05em] text-primary">{title}</h1>
      <p className="mt-3 text-center text-sm text-muted-foreground">
        {mode === "reset" ? "Enter your account email and we'll send you a secure reset link." : "For salon staff only. Clients don't need an account to book."}
      </p>
      <form onSubmit={submit} className="mt-10 space-y-5">
        <Field label="Email"><input className={inputCls} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></Field>
        {mode !== "reset" && <Field label="Password"><input className={inputCls} type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "in" ? "current-password" : "new-password"} /></Field>}
        <button disabled={busy} className="eyebrow min-h-12 w-full bg-primary py-4 text-primary-foreground hover:bg-deep disabled:opacity-60">
          {busy ? "Please wait…" : mode === "in" ? "Sign in" : mode === "up" ? "Create account" : "Send reset link"}
        </button>
      </form>
      {mode === "in" && (
        <button type="button" onClick={() => setMode("reset")} className="eyebrow mx-auto mt-4 flex min-h-11 items-center text-muted-foreground hover:text-primary">
          Forgot password?
        </button>
      )}
      <button type="button" onClick={() => setMode(mode === "up" ? "in" : mode === "reset" ? "in" : "up")} className="eyebrow mx-auto mt-2 flex min-h-11 items-center text-muted-foreground hover:text-primary">
        {mode === "in" ? "First time? Create the owner account" : "Back to sign in"}
      </button>
    </div>
  );
}
