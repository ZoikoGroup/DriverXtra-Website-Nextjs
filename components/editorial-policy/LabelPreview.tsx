"use client";

import { useState } from "react";
import { labelIds, labels, type LabelId } from "./data";

/** Choose a content label → preview how the top of an article would look with it. */
export default function LabelPreview() {
  const [id, setId] = useState<LabelId>("editorial");
  const l = labels[id];

  return (
    <div className="mt-6">
      <fieldset className="rounded-2xl border border-slate-200 bg-white p-2 pt-1">
        <legend className="px-1 text-[13px] font-semibold text-ink">Label</legend>
        <div className="flex flex-wrap gap-2">
          {labelIds.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={id === k}
              onClick={() => setId(k)}
              className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-300 ${
                id === k ? "border-navy bg-navy text-white shadow-md" : "border-slate-200 text-ink hover:-translate-y-0.5 hover:border-ink"
              }`}
            >
              {labels[k].name}
            </button>
          ))}
        </div>
      </fieldset>

      <article key={id} aria-live="polite" className="animate-fade-up mt-2 max-w-xl rounded-2xl border border-slate-200 bg-white p-4 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
        <p className={`flex items-center gap-1.5 text-[12px] font-medium ${l.text}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${l.dot}`} /> {l.name}
        </p>
        <p className="mt-2 rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example article</p>
        <h3 className="mt-2 text-[16px] font-bold text-ink">How to read a tyre sidewall</h3>
        <p className="mt-1 text-[11px] text-slate-500">
          {l.byline} · version 1.0 · 27 Nov 2026 ·{" "}
          <a href="#corrections" className="underline underline-offset-2 transition-colors hover:text-ink">
            Report an error
          </a>
        </p>
        <p className="mt-2 text-[13px] text-ink">{l.note}</p>
      </article>
    </div>
  );
}
