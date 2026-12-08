"use client";

import { useState } from "react";
import { AlertTriangle, CircleCheck, RotateCcw, Wrench } from "lucide-react";
import { partTypes } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** Pick a part type and tick the details you know. Nothing is saved; no VIN needed. */
export default function DetailsChecklist() {
  const [typeId, setTypeId] = useState("");
  const [ticked, setTicked] = useState<Set<string>>(new Set());
  const type = partTypes.find((p) => p.id === typeId);

  const toggle = (d: string) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d);
      else next.add(d);
      return next;
    });

  const missing = type ? type.details.filter((d) => !ticked.has(d)) : [];
  const done = type ? type.details.length - missing.length : 0;
  const pct = type && type.details.length ? Math.round((done / type.details.length) * 100) : 0;

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
        <label htmlFor="dc-type" className="block text-[12px] font-semibold text-ink">
          Part type
        </label>
        <select
          id="dc-type"
          value={typeId}
          onChange={(e) => {
            setTypeId(e.target.value);
            setTicked(new Set());
          }}
          className={`${field} mt-1.5`}
        >
          <option value="">Choose</option>
          {partTypes.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>

        {type && !type.pro && (
          <fieldset key={type.id} className="animate-fade-up mt-4">
            <legend className="text-[12px] font-semibold text-ink">Tick what you know</legend>
            <ul className="mt-2 space-y-1.5">
              {type.details.map((d) => (
                <li key={d}>
                  <label className={`group flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-[13px] transition-colors ${ticked.has(d) ? "border-emerald-200 bg-emerald-50 text-ink" : "border-slate-200 text-slate-700 hover:border-slate-400"}`}>
                    <input type="checkbox" checked={ticked.has(d)} onChange={() => toggle(d)} className="h-4 w-4 accent-[#059669]" />
                    {d}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        )}
      </div>

      <div aria-live="polite">
        {!type ? (
          <div className="flex min-h-[120px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-[13px] text-slate-500 transition-colors hover:border-slate-400">
            <Wrench className="h-5 w-5 text-slate-400" aria-hidden />
            <p className="mt-2">See which details you still need before comparing parts.</p>
          </div>
        ) : type.pro ? (
          <div key={type.id} className="animate-pop rounded-2xl border border-red-200 bg-red-50 p-5 text-[13px] text-red-900">
            <p className="flex items-center gap-2 text-[15px] font-bold">
              <AlertTriangle className="h-5 w-5" aria-hidden /> Professionals only
            </p>
            <p className="mt-2">
              {type.label} are matched and often coded to your exact vehicle. Don&apos;t buy or fit these yourself — a qualified technician will identify the right
              part from your VIN.
            </p>
          </div>
        ) : (
          <div key={type.id} className="animate-pop rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold text-slate-500">{type.label}</p>
                <p className="mt-1 text-2xl font-extrabold text-ink">
                  {done} of {type.details.length} details
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTicked(new Set())}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition-colors hover:border-ink hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Clear
              </button>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Details known">
              <div className={`h-full rounded-full transition-all duration-500 ${missing.length ? "bg-brand" : "bg-emerald-500"}`} style={{ width: `${pct}%` }} />
            </div>
            {missing.length ? (
              <>
                <p className="mt-4 text-[13px] font-semibold text-ink">Still needed</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px] text-slate-600">
                  {missing.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-4 flex items-start gap-2 text-[13px] font-semibold text-emerald-800">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> You have the details that decide fitment. Compare them with each listing&apos;s fitment
                information.
              </p>
            )}
            <p className="mt-4 text-[11px] text-slate-500">Having these details doesn&apos;t confirm a part fits — it helps you compare listings properly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
