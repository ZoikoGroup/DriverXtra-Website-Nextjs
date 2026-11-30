"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { results, toneStyles } from "./data";

/** Example result types; each card can reveal what you could do next. */
export default function ResultTypes() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mt-8 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {results.map((r, i) => {
        const tone = toneStyles[r.tone];
        const isOpen = open === i;
        return (
          <Reveal key={r.title} delay={i * 80}>
            <article className="group rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
              <h3 className={`flex items-center gap-2 text-[14px] font-semibold ${tone.text}`}>
                <span className={`h-2 w-2 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150 ${tone.dot}`} />
                {r.title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-slate-600">{r.text}</p>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-slate-500 transition-colors hover:text-ink"
              >
                What you could do next <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && <p className={`mt-2 animate-fade-up rounded-lg px-3 py-2 text-[12px] leading-relaxed ${tone.panel}`}>{r.next}</p>}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
