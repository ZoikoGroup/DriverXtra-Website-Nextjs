"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

const rows = [
  { k: "What happened", v: "The listing is hidden from search and can't be bought." },
  { k: "Rule", v: "Emissions defeat devices — policy PC-DEMO-1.0 §2.1, United Kingdom, effective [date to be approved]" },
  { k: "Why", v: "The title and description describe a “DPF delete kit”." },
  { k: "What you can do", v: "Remove the item, or appeal if you think this is wrong." },
];

/** Example seller notice. "Appeal this decision" opens a short demo appeal — nothing is sent. */
export default function RestrictionNotice() {
  const [stage, setStage] = useState<"notice" | "appeal" | "sent" | "removed">("notice");
  const [reason, setReason] = useState("");
  const [tried, setTried] = useState(false);
  const bad = reason.trim().length < 15;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!bad) setStage("sent");
  };

  const pill = "inline-flex h-9 items-center rounded-full border px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
      <p className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example seller notice</p>
      <h3 className="mt-2 text-[16px] font-bold text-ink">Listing LST-7781 {stage === "removed" ? "removed by you" : "restricted"}</h3>
      <dl className="mt-2 grid grid-cols-[110px_1fr] gap-x-3 gap-y-2 text-[13px]">
        {rows.map((r) => (
          <div key={r.k} className="contents">
            <dt className="text-slate-500">{r.k}</dt>
            <dd className="font-semibold text-ink">{r.v}</dd>
          </div>
        ))}
      </dl>

      <div aria-live="polite">
        {stage === "notice" && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => setStage("appeal")} className={`${pill} border-slate-300 text-ink hover:border-ink`}>
              Appeal this decision
            </button>
            <button type="button" onClick={() => setStage("removed")} className={`${pill} border-transparent text-slate-600 hover:text-red-700`}>
              Remove the item
            </button>
          </div>
        )}
        {stage === "appeal" && (
          <form onSubmit={submit} noValidate className="mt-3 animate-fade-up rounded-xl bg-slate-50 p-3">
            <label htmlFor="pc-appeal" className="block text-[12px] font-semibold text-ink">
              Why is this decision wrong?
            </label>
            <textarea
              id="pc-appeal"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              aria-invalid={tried && bad}
              placeholder="For example: it's a genuine replacement DPF, not a delete kit — the title was wrong."
              className={`mt-1.5 w-full resize-y rounded-lg border bg-white px-3 py-2.5 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none ${tried && bad ? "border-red-500" : "border-slate-300"}`}
            />
            {tried && bad && <p className="mt-1 animate-fade-up text-[12px] font-medium text-red-700">Explain in at least 15 characters.</p>}
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="submit" className={`${pill} btn-shine border-brand bg-brand text-ink hover:bg-brand-dark`}>
                Send appeal (demo)
              </button>
              <button type="button" onClick={() => setStage("notice")} className={`${pill} border-slate-300 text-ink hover:border-ink`}>
                Cancel
              </button>
            </div>
          </form>
        )}
        {stage === "sent" && (
          <p className="mt-3 flex animate-fade-up gap-2 rounded-xl bg-emerald-50 p-3 text-[13px] text-emerald-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 animate-pop" /> Appeal received. Someone who wasn&apos;t involved will review it, and you&apos;ll get a reasoned answer.
          </p>
        )}
        {stage !== "notice" && stage !== "appeal" && (
          <button
            type="button"
            onClick={() => {
              setStage("notice");
              setReason("");
              setTried(false);
            }}
            className="mt-2 text-[12px] font-semibold text-slate-500 underline underline-offset-2 hover:text-gold"
          >
            Reset example
          </button>
        )}
      </div>
    </article>
  );
}
