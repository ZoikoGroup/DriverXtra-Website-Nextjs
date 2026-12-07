"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { concernTypes } from "./data";

const field = "w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const errorText = "mt-1.5 animate-fade-up text-[12px] font-medium text-red-700";

/** Looks like a card or ID number: 9+ digits, allowing spaces or dashes between them. */
const looksSensitive = (s: string) => /(?:\d[ -]?){9,}/.test(s) || /password\s*[:=]/i.test(s);

/** Demo privacy concern form — nothing is sent. */
export default function ConcernForm() {
  const [type, setType] = useState("");
  const [details, setDetails] = useState("");
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<{ ref: string; withEmail: boolean } | null>(null);

  const errors = {
    type: !type ? "Choose an option." : undefined,
    details:
      details.trim().length < 10
        ? "Tell us a bit more — at least 10 characters."
        : looksSensitive(details)
          ? "This looks like it includes a password, card or ID number. Please remove it."
          : undefined,
    email: email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? "Enter a valid email, or leave it blank." : undefined,
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!errors.type && !errors.details && !errors.email) setSent({ ref: `PC-${Math.floor(10000 + Math.random() * 90000)}`, withEmail: !!email.trim() });
  };

  const card = "rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] sm:p-6";

  if (sent) {
    return (
      <div className={`${card} animate-fade-up`} role="status">
        <p className="flex items-center gap-2 text-[16px] font-bold text-ink">
          <CheckCircle2 className="h-6 w-6 animate-pop text-emerald-600" /> Concern received — {sent.ref}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
          Our privacy team will look into it. {sent.withEmail ? "We'll send updates to the email you gave." : "You didn't add an email, so keep this reference if you contact us again."}
        </p>
        <p className="mt-2 text-[12px] text-slate-500">Demo only — nothing was sent.</p>
        <button
          type="button"
          onClick={() => {
            setType("");
            setDetails("");
            setEmail("");
            setTried(false);
            setSent(null);
          }}
          className="mt-4 inline-flex h-10 items-center rounded-full border border-slate-300 px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
        >
          Report another concern
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={card}>
      <fieldset>
        <legend className="text-[12px] font-semibold text-ink">What happened?</legend>
        <div className="mt-2 space-y-1">
          {concernTypes.map((t) => (
            <label key={t} className="flex w-fit cursor-pointer items-center gap-3 rounded-md px-1 py-1.5 text-[13px] text-ink transition-transform duration-300 hover:translate-x-1">
              <input type="radio" name="pd-concern" checked={type === t} onChange={() => setType(t)} className="h-4 w-4 accent-[#e8ac00]" />
              {t}
            </label>
          ))}
        </div>
        {tried && errors.type ? <p className={errorText}>{errors.type}</p> : !type && <p className="mt-1 text-[13px] text-slate-600">Choose an option.</p>}
      </fieldset>

      <label htmlFor="pd-details" className="mt-4 block text-[12px] font-semibold text-ink">
        Tell us more
      </label>
      <textarea
        id="pd-details"
        rows={3}
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        aria-invalid={tried && !!errors.details}
        aria-describedby="pd-details-hint"
        className={`${field} mt-1.5 resize-y py-2.5 ${tried && errors.details ? "border-red-500" : "border-slate-300"}`}
      />
      <p id="pd-details-hint" className="mt-1 text-[11px] text-slate-500">
        Don&apos;t include passwords, card numbers or ID numbers.
      </p>
      {tried && errors.details && <p className={errorText}>{errors.details}</p>}

      <label htmlFor="pd-email" className="mt-4 block text-[12px] font-semibold text-ink">
        Email for updates (optional)
      </label>
      <input
        id="pd-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={tried && !!errors.email}
        className={`${field} mt-1.5 h-11 ${tried && errors.email ? "border-red-500" : "border-slate-300"}`}
      />
      {tried && errors.email && <p className={errorText}>{errors.email}</p>}

      <button
        type="submit"
        className="btn-shine mt-4 inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]"
      >
        Send
      </button>
    </form>
  );
}
