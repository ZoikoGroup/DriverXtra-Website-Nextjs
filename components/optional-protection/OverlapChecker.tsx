"use client";

import { useState } from "react";
import { Check, TriangleAlert } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { existingCover, type ExistingCoverId } from "./data";

export default function OverlapChecker() {
  const [checked, setChecked] = useState<Set<ExistingCoverId>>(new Set());

  const toggle = (id: ExistingCoverId) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const overlaps = existingCover.filter((c) => checked.has(c.id));

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      <Reveal direction="right">
        <fieldset className="rounded-2xl border border-slate-200 bg-white p-5">
          <legend className="sr-only">Cover you already have</legend>
          <ul className="space-y-1">
            {existingCover.map((c) => {
              const isOn = checked.has(c.id);
              return (
                <li key={c.id}>
                  <label className="group flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-[13px] text-ink transition-colors hover:bg-slate-50">
                    <input type="checkbox" checked={isOn} onChange={() => toggle(c.id)} className="peer sr-only" />
                    <span
                      className={`grid h-4.5 w-4.5 shrink-0 place-items-center rounded border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40 ${
                        isOn ? "border-brand bg-brand text-ink" : "border-slate-300 bg-white group-hover:border-brand"
                      }`}
                    >
                      {isOn && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                    {c.label}
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      </Reveal>
      <Reveal direction="left" delay={120}>
        <div aria-live="polite">
          {overlaps.length === 0 ? (
            <p className="pt-2 text-[12px] text-slate-500">No overlaps to show yet.</p>
          ) : (
            <ul className="space-y-3">
              {overlaps.map((c) => (
                <li key={c.id} className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[13px] leading-relaxed text-ink">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    <span className="font-semibold">Possible overlap · </span>
                    {c.overlap}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Reveal>
    </div>
  );
}
