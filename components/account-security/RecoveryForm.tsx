"use client";

import { useState, type FormEvent } from "react";
import { Loader2, MailCheck } from "lucide-react";

type Stage = "form" | "sending" | "done";

/** Account recovery start. Always shows the same message, so it never reveals whether an address has an account. Demo only. */
export default function RecoveryForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [stage, setStage] = useState<Stage>("form");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setStage("sending");
    setTimeout(() => setStage("done"), 900);
  };

  if (stage === "done") {
    return (
      <div role="status" className="h-full animate-fade-up rounded-2xl border border-slate-200 bg-white p-5">
        <p className="flex items-center gap-2 text-[15px] font-bold text-ink">
          <MailCheck className="h-5 w-5 animate-pop text-emerald-600" /> Check your email
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
          If an account uses that address, we&apos;ve sent the next recovery steps to it. This is a demo, so no email was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setEmail("");
            setStage("form");
          }}
          className="mt-4 inline-flex h-10 items-center rounded-full border border-slate-300 px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
        >
          Use a different address
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="h-full rounded-2xl border border-slate-200 bg-white p-5">
      <label htmlFor="recovery-email" className="block text-[12px] font-semibold text-ink">
        Email address on your account
      </label>
      <input
        id="recovery-email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError("");
        }}
        aria-invalid={!!error}
        aria-describedby={error ? "recovery-email-error" : undefined}
        className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none ${error ? "border-red-500" : "border-slate-300"}`}
      />
      {error && (
        <p id="recovery-email-error" className="mt-1.5 animate-fade-up text-[12px] font-medium text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={stage === "sending"}
        className="btn-shine mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)] disabled:opacity-70"
      >
        {stage === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
        Start recovery
      </button>
    </form>
  );
}
