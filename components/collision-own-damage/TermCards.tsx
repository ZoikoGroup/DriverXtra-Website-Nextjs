"use client";

import Reveal from "@/components/ui/Reveal";
import { useMarket } from "@/components/insurance-market/MarketContext";
import { coverTerms } from "./data";

/** The card for the term used in the chosen market is outlined. */
export default function TermCards() {
  const { coverTerm } = useMarket();

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {coverTerms.map((t, i) => {
        const isLocal = t.id === coverTerm;
        return (
          <Reveal key={t.id} delay={i * 100} className="h-full">
            <article
              className={`h-full rounded-2xl border-2 bg-white p-5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] ${
                isLocal ? "border-ink" : "border-slate-200 hover:border-brand/60"
              }`}
            >
              <h3 className="flex flex-wrap items-center gap-2 text-[14px] font-bold text-ink">
                {t.title}
                {isLocal && <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold">Used in your market</span>}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{t.text}</p>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
