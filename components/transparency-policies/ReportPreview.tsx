"use client";

import { useState } from "react";
import { BarChart3, EyeOff } from "lucide-react";
import { reportSections } from "./data";

/** Empty state for the transparency report, with an optional preview of the planned layout (no figures). */
export default function ReportPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-8 rounded-2xl border border-dashed border-slate-300 px-5 py-8 text-center">
      <p className="text-[15px] font-bold text-ink">No transparency report has been published</p>
      <p className="mx-auto mt-1 max-w-md text-[13px] leading-relaxed text-slate-600">When one is, it will explain what&apos;s counted, the period covered, and why some small figures are withheld.</p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="tp-report-layout"
        onClick={() => setOpen((v) => !v)}
        className="mt-4 inline-flex h-9 items-center rounded-full border border-slate-300 bg-white px-4 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
      >
        {open ? "Hide the report layout" : "Preview the report layout"}
      </button>

      {open && (
        <div id="tp-report-layout" className="mt-6 animate-fade-up text-left">
          <p className="flex flex-wrap items-center justify-between gap-2 rounded-t-xl bg-navy px-4 py-3 text-[13px] text-white">
            <span className="font-semibold">Transparency report · period [to be set]</span>
            <span className="rounded border border-dashed border-amber-300 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-200 uppercase">Layout only — no figures</span>
          </p>
          <div className="grid gap-3 rounded-b-xl border border-t-0 border-slate-200 bg-white p-4 sm:grid-cols-2">
            {reportSections.map((s, i) => (
              <div key={s.title} className="animate-fade-up rounded-lg border border-slate-200 p-4 transition-shadow hover:shadow-md" style={{ animationDelay: `${i * 70}ms` }}>
                <p className="flex items-center gap-2 text-[13px] font-bold text-ink">
                  <BarChart3 className="h-4 w-4 text-gold" /> {s.title}
                </p>
                <p className="mt-1 text-[12px] text-slate-600">{s.text}</p>
                <p className="mt-3 text-2xl font-extrabold text-slate-300">—</p>
              </div>
            ))}
            <p className="flex gap-2 text-[11px] text-slate-500 sm:col-span-2">
              <EyeOff className="h-3.5 w-3.5 shrink-0" /> Figures below 10 would be shown as &quot;fewer than 10&quot; so nobody can be identified.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
