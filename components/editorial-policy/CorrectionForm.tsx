"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, RotateCcw } from "lucide-react";

const field = "w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** VIN (17 chars, no I/O/Q, with at least one digit) or a UK-style registration — we ask people not to send these. */
const SENSITIVE = /\b(?=[A-HJ-NPR-Z0-9]*\d)[A-HJ-NPR-Z0-9]{17}\b|\b[A-Z]{2}[0-9]{2}\s?[A-Z]{3}\b/i;

/** Correction request form — demo only: nothing is sent; a reference is shown on submit. */
export default function CorrectionForm() {
  const [page, setPage] = useState("");
  const [wrong, setWrong] = useState("");
  const [source, setSource] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ ref: string; reply: boolean } | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (page.trim().length < 3) errs.page = "Tell us the page title or paste a link.";
    if (wrong.trim().length < 10) errs.wrong = "Describe what's wrong in a sentence or two.";
    else if (SENSITIVE.test(wrong)) errs.wrong = "This looks like it includes a registration or VIN — please remove it.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = "Enter a valid email, or leave it blank.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // Generated on submit only, so server and client render the same initial HTML.
    setSent({ ref: `COR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`, reply: !!email.trim() });
  };

  const reset = () => {
    setPage("");
    setWrong("");
    setSource("");
    setEmail("");
    setErrors({});
    setSent(null);
  };

  const err = (k: string) =>
    errors[k] && (
      <p id={`cf-${k}-err`} className="mt-1 text-[11px] font-medium text-red-600">
        {errors[k]}
      </p>
    );
  const border = (k: string) => (errors[k] ? "border-red-400" : "border-slate-300");

  if (sent)
    return (
      <div aria-live="polite" className="animate-pop rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <p className="flex items-center gap-2 text-[16px] font-bold text-emerald-900">
          <CircleCheck className="h-5 w-5" aria-hidden /> Correction request received
        </p>
        <p className="mt-2 text-[13px] text-emerald-900">
          Reference <span className="font-mono font-bold">{sent.ref}</span>. An editor will check it against the source.{" "}
          {sent.reply ? "We'll email you with the outcome." : "You didn't leave an email, so we won't reply — any correction will appear on the page with a dated note."}
        </p>
        <p className="mt-2 text-[11px] text-emerald-800">Demo only — nothing was sent.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-white px-3 py-1.5 text-[12px] font-semibold text-emerald-900 transition-colors hover:border-emerald-600"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Report another
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
      <label htmlFor="cf-page" className="block text-[12px] font-semibold text-ink">
        Page or article
      </label>
      <input
        id="cf-page"
        value={page}
        onChange={(e) => setPage(e.target.value)}
        placeholder="Title or link"
        aria-invalid={!!errors.page}
        aria-describedby={errors.page ? "cf-page-err" : undefined}
        className={`${field} ${border("page")} mt-1.5 h-11`}
      />
      {err("page")}

      <label htmlFor="cf-wrong" className="mt-4 block text-[12px] font-semibold text-ink">
        What&apos;s wrong?
      </label>
      <textarea
        id="cf-wrong"
        rows={4}
        value={wrong}
        onChange={(e) => setWrong(e.target.value)}
        aria-invalid={!!errors.wrong}
        aria-describedby={errors.wrong ? "cf-wrong-err" : "cf-wrong-hint"}
        className={`${field} ${border("wrong")} mt-1.5 resize-y py-2`}
      />
      {errors.wrong ? (
        err("wrong")
      ) : (
        <p id="cf-wrong-hint" className="mt-1 text-[11px] text-slate-500">
          Don&apos;t include personal details like your registration, VIN or documents.
        </p>
      )}

      <label htmlFor="cf-source" className="mt-4 block text-[12px] font-semibold text-ink">
        Source showing the correct information (optional)
      </label>
      <input id="cf-source" value={source} onChange={(e) => setSource(e.target.value)} className={`${field} border-slate-300 mt-1.5 h-11`} />

      <label htmlFor="cf-email" className="mt-4 block text-[12px] font-semibold text-ink">
        Email for a reply (optional)
      </label>
      <input
        id="cf-email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? "cf-email-err" : undefined}
        className={`${field} ${border("email")} mt-1.5 h-11`}
      />
      {err("email")}

      <button
        type="submit"
        className="btn-shine mt-5 h-11 rounded-full bg-brand px-6 text-[14px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(255,194,14,0.7)]"
      >
        Send correction request
      </button>
    </form>
  );
}
