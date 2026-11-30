"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { stages } from "./data";

/** The three stages as selectable cards; the chosen stage shows what happens there. */
export default function StageSteps() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Soft check stages" className="grid gap-4 md:grid-cols-3">
        {stages.map(({ title, text, icon: Icon }, i) => {
          const on = active === i;
          return (
            <Reveal key={title} delay={i * 100} className="h-full">
              <button
                type="button"
                role="tab"
                id={`stage-tab-${i}`}
                aria-selected={on}
                aria-controls="stage-panel"
                onClick={() => setActive(i)}
                className={`group flex h-full w-full gap-3 rounded-2xl border bg-white p-4 text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] ${
                  on ? "border-brand ring-2 ring-brand/30" : "border-slate-200 hover:border-brand/60"
                }`}
              >
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-500 group-hover:scale-110 ${on ? "bg-brand text-ink" : "bg-navy text-brand"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[14px] font-bold text-ink">
                    {i + 1}. {title}
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-slate-600">{text}</span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${active}`} key={active} className="mt-4 animate-fade-up rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-[13px] font-bold text-ink">
          Stage {active + 1}: {stage.title}
        </p>
        <ul className="mt-2 grid gap-1.5 text-[13px] text-slate-700 sm:grid-cols-3">
          {stage.details.map((d) => (
            <li key={d} className="flex gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={3} /> {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
