"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

/** Example pre-contract information. Switch the seller type to see how the buyer's rights line changes. */
export default function DisclosureExample() {
  const [trader, setTrader] = useState(true);

  const rows = [
    { k: "Seller", v: trader ? "Example Motors Ltd · trading address shown on request" : "Private seller · verified account" },
    {
      k: "Your rights",
      v: trader ? (
        <>
          Buying from a trader in the UK gives you statutory consumer rights.{" "}
          <a
            href="https://www.gov.uk/consumer-protection-rights"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 underline underline-offset-2 transition-colors hover:text-gold"
          >
            GOV.UK guidance
            <ArrowUpRight className="h-3 w-3" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </>
      ) : (
        "Buying privately gives you fewer rights — the vehicle must be as described and the seller must have the right to sell it."
      ),
    },
    { k: "Total price", v: "£12,450 including all mandatory fees" },
    { k: "Write-off status", v: "None reported (sources and date in Vehicle History)" },
    { k: "Rule pack", v: "LC-DEMO-0.1 · last reviewed [date to be approved]" },
  ];

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
      <p className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example — pre-contract information</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[16px] font-bold text-ink">2019 Example Hatchback · sold by {trader ? "a trader" : "a private seller"}</h3>
        <div role="group" aria-label="Seller type" className="inline-flex rounded-full border border-slate-300 p-0.5 text-[11px] font-semibold">
          {[
            { label: "Trader", on: trader, v: true },
            { label: "Private", on: !trader, v: false },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={o.on}
              onClick={() => setTrader(o.v)}
              className={`rounded-full px-3 py-1 transition-colors duration-300 ${o.on ? "bg-navy text-white" : "text-ink hover:text-gold"}`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <dl key={String(trader)} className="mt-2 grid animate-fade-up grid-cols-[110px_1fr] gap-x-3 gap-y-2 text-[13px]">
        {rows.map((r) => (
          <div key={r.k} className="contents">
            <dt className="text-slate-500">{r.k}</dt>
            <dd className="font-semibold text-ink">{r.v}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
