"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Siren } from "lucide-react";
import { reportTypes, rules } from "./data";

const field = "w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const errorText = "mt-1.5 animate-fade-up text-[12px] font-medium text-red-700";
const primaryBtn =
  "btn-shine inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";

/** Demo report form — nothing is sent. The reference is created on submit only. */
export default function ReportContentForm() {
  const [type, setType] = useState("");
  const [link, setLink] = useState("");
  const [rule, setRule] = useState("not-sure");
  const [details, setDetails] = useState("");
  const [safety, setSafety] = useState(false);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<{ ref: string; safety: boolean } | null>(null);

  const errors = {
    type: !type ? "Choose what you're reporting." : undefined,
    link: link.trim().length < 3 ? "Add a link or reference, such as LST-7781." : undefined,
    details: details.trim().length < 10 ? "Tell us what you saw — at least 10 characters." : undefined,
  };
  const valid = !errors.type && !errors.link && !errors.details;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (valid) setSent({ ref: `RP-${Math.floor(10000 + Math.random() * 90000)}`, safety });
  };

  const reset = () => {
    setType("");
    setLink("");
    setRule("not-sure");
    setDetails("");
    setSafety(false);
    setTried(false);
    setSent(null);
  };

  const card = "mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] sm:p-6";

  if (sent) {
    return (
      <div className={`${card} animate-fade-up`} role="status">
        <p className="flex items-center gap-2 text-[16px] font-bold text-ink">
          <CheckCircle2 className="h-6 w-6 animate-pop text-emerald-600" /> Report received — {sent.ref}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
          {sent.safety
            ? "Because you marked a safety risk, it goes to the front of the queue. The item can be paused while it's reviewed."
            : "A reviewer will look at it. A report starts a review — it isn't a judgment, so the item stays up unless a rule is broken."}
        </p>
        <p className="mt-2 text-[12px] text-slate-500">Demo only — nothing was sent.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 inline-flex h-10 items-center rounded-full border border-slate-300 px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
        >
          Report something else
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={card}>
      <fieldset>
        <legend className="text-[12px] font-semibold text-ink">What are you reporting?</legend>
        <div className="mt-2 space-y-1">
          {reportTypes.map((t) => (
            <label key={t} className="flex w-fit cursor-pointer items-center gap-3 rounded-md px-1 py-1.5 text-[13px] text-ink transition-transform duration-300 hover:translate-x-1">
              <input type="radio" name="pc-report-type" checked={type === t} onChange={() => setType(t)} className="h-4 w-4 accent-[#e8ac00]" />
              {t}
            </label>
          ))}
        </div>
        {tried && errors.type ? <p className={errorText}>{errors.type}</p> : !type && <p className="mt-1 text-[13px] text-slate-600">Choose what you&apos;re reporting.</p>}
      </fieldset>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="pc-link" className="block text-[12px] font-semibold text-ink">
            Link or reference
          </label>
          <input
            id="pc-link"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            aria-invalid={tried && !!errors.link}
            className={`${field} mt-1.5 h-11 ${tried && errors.link ? "border-red-500" : "border-slate-300"}`}
          />
          {tried && errors.link && <p className={errorText}>{errors.link}</p>}
        </div>
        <div>
          <label htmlFor="pc-rule" className="block text-[12px] font-semibold text-ink">
            Which rule might it break?
          </label>
          <select id="pc-rule" value={rule} onChange={(e) => setRule(e.target.value)} className={`${field} mt-1.5 h-11 border-slate-300`}>
            <option value="not-sure">Not sure</option>
            {rules.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label htmlFor="pc-details" className="mt-4 block text-[12px] font-semibold text-ink">
        What did you see?
      </label>
      <textarea
        id="pc-details"
        rows={3}
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        aria-invalid={tried && !!errors.details}
        className={`${field} mt-1.5 resize-y py-2.5 ${tried && errors.details ? "border-red-500" : "border-slate-300"}`}
      />
      {tried && errors.details && <p className={errorText}>{errors.details}</p>}

      <label className="mt-4 flex w-fit cursor-pointer items-center gap-2.5 text-[13px] font-semibold text-ink">
        <input type="checkbox" checked={safety} onChange={(e) => setSafety(e.target.checked)} className="h-4 w-4 accent-[#e8ac00]" />
        This is a safety risk — someone could be hurt
      </label>
      {safety && (
        <p className="mt-2 flex animate-fade-up gap-2 rounded-lg bg-red-50 px-3 py-2 text-[12px] text-red-800">
          <Siren className="h-4 w-4 shrink-0" /> If someone is in immediate danger, contact your local emergency services first.
        </p>
      )}

      <p className="mt-4 text-[11px] text-slate-500">Your identity isn&apos;t shared with the seller unless the law requires it.</p>
      <button type="submit" className={`${primaryBtn} mt-2`}>
        Send report
      </button>
    </form>
  );
}
