"use client";

import { useState } from "react";
import { AlertOctagon, CalendarCheck, Clock, RotateCcw } from "lucide-react";
import { symptoms, urgencies } from "./data";

const icons = { stop: AlertOctagon, soon: Clock, plan: CalendarCheck };

/** Pick one symptom → how urgent it usually is and which system to look at. A hint, not a diagnosis. */
export default function SymptomChecker() {
  const [picked, setPicked] = useState("");
  const s = symptoms.find((x) => x.id === picked);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
      <fieldset>
        <legend className="text-[12px] font-bold text-ink">What have you noticed?</legend>
        <ul className="mt-2 space-y-0.5">
          {symptoms.map((x) => (
            <li key={x.id}>
              <label
                className={`group flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors ${
                  picked === x.id ? "bg-slate-100 font-semibold text-ink" : "text-slate-700 hover:bg-slate-50 hover:text-ink"
                }`}
              >
                <input type="radio" name="symptom" value={x.id} checked={picked === x.id} onChange={() => setPicked(x.id)} className="h-4 w-4 accent-[#0b1220]" />
                {x.label}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <div aria-live="polite">
        {s &&
          (() => {
            const u = urgencies[s.urgency];
            const Icon = icons[s.urgency];
            return (
              <div key={s.id} className={`animate-pop mt-4 rounded-xl border p-4 ${u.box}`}>
                <div className="flex items-start justify-between gap-3">
                  <p className={`flex items-center gap-2 text-[15px] font-bold ${u.text}`}>
                    <Icon className="h-5 w-5" aria-hidden /> {u.label}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPicked("")}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-ink hover:text-ink"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden /> Clear
                  </button>
                </div>
                <p className="mt-2 text-[13px] text-ink">
                  <span className="font-semibold">Where to look:</span> {s.system}
                </p>
                <p className="mt-1 text-[13px] text-ink">{s.advice}</p>
                <p className="mt-2 text-[11px] text-slate-600">A hint about where to look — not a diagnosis. Only a qualified check can find the actual fault.</p>
              </div>
            );
          })()}
      </div>
    </div>
  );
}
