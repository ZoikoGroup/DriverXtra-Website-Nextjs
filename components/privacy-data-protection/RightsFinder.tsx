"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Clock, Scale, ShieldCheck } from "lucide-react";
import { jurisdictions, rightLabels, type RightId } from "./data";

const field = "h-11 w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const primaryBtn =
  "btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";

/** Choose where you live → the rights that apply there, plus a demo request. Nothing is sent. */
export default function RightsFinder() {
  const [place, setPlace] = useState("");
  const [right, setRight] = useState<RightId | null>(null);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<{ ref: string; right: RightId } | null>(null);
  const j = jurisdictions.find((x) => x.id === place);

  const choosePlace = (id: string) => {
    setPlace(id);
    setRight(null);
    setTried(false);
    setSent(null);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (right) setSent({ ref: `PR-${Math.floor(10000 + Math.random() * 90000)}`, right });
  };

  return (
    <div className="mt-6">
      <label htmlFor="pd-place" className="block text-[12px] font-semibold text-ink">
        Where do you live?
      </label>
      <select id="pd-place" value={place} onChange={(e) => choosePlace(e.target.value)} className={`${field} mt-1.5 max-w-xs border-slate-300`}>
        <option value="">Choose</option>
        {jurisdictions.map((x) => (
          <option key={x.id} value={x.id}>
            {x.label}
          </option>
        ))}
      </select>

      <div aria-live="polite">
        {!j ? (
          <p className="mt-3 text-[12px] text-slate-500">Choose where you live to see which rights apply.</p>
        ) : (
          <div key={j.id} className="mt-5 animate-fade-up">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Scale className="h-4 w-4 text-gold" /> {j.law}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold" /> Reply time: {j.response}
              </span>
            </p>
            {j.note && <p className="mt-2 text-[12px] text-slate-500">{j.note}</p>}

            {sent ? (
              <div className="mt-4 max-w-2xl animate-fade-up rounded-2xl border border-emerald-200 bg-emerald-50 p-5" role="status">
                <p className="flex items-center gap-2 text-[15px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-5 w-5 animate-pop" /> Request {sent.ref} received — {rightLabels[sent.right].label.toLowerCase()}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-emerald-900">
                  We&apos;ll confirm it&apos;s you through your signed-in account before sharing or changing anything. Reply time: {j.response}.
                </p>
                <p className="mt-1 text-[12px] text-emerald-900/70">Demo only — nothing was sent.</p>
                <button type="button" onClick={() => setSent(null)} className="mt-3 text-[12px] font-semibold text-emerald-800 underline underline-offset-2 hover:text-gold">
                  Make another request
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <fieldset className="mt-4">
                  <legend className="text-[12px] font-semibold text-ink">Rights that apply — choose one to make a request</legend>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {j.rights.map((id, i) => {
                      const on = right === id;
                      return (
                        <label
                          key={id}
                          className={`group flex h-full animate-fade-up cursor-pointer gap-3 rounded-xl border bg-white p-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/50 ${
                            on ? "border-brand ring-2 ring-brand/30" : "border-slate-200 hover:border-brand/60"
                          }`}
                          style={{ animationDelay: `${i * 50}ms` }}
                        >
                          <input type="radio" name="pd-right" checked={on} onChange={() => setRight(id)} className="mt-1 h-4 w-4 shrink-0 accent-[#e8ac00]" />
                          <span>
                            <span className="block text-[14px] font-bold text-ink">{rightLabels[id].label}</span>
                            <span className="mt-1 block text-[12px] leading-relaxed text-slate-600">{rightLabels[id].text}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {tried && !right && <p className="mt-2 animate-fade-up text-[12px] font-medium text-red-700">Choose the right you want to use.</p>}
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button type="submit" className={primaryBtn}>
                    <ShieldCheck className="h-4 w-4" /> Start request (demo)
                  </button>
                  {j.authority && (
                    <p className="text-[12px] text-slate-600">
                      Not happy with our answer? Complain to{" "}
                      <a href={j.authority.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 underline underline-offset-2 transition-colors hover:text-gold">
                        {j.authority.name}
                        <ArrowUpRight className="h-3 w-3" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
