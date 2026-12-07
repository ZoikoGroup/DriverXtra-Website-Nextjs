"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, KeyRound, LifeBuoy, Siren } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { problems, type ProblemId } from "./data";
import { OPEN_CASE_EVENT } from "./SupportCase";

const primaryBtn =
  "btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";
const ghostBtn =
  "inline-flex h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink";

/** "What's the problem?" cards. Picking one shows guidance; case-type problems can open the demo case below. */
export default function ProblemChooser() {
  const [picked, setPicked] = useState<ProblemId | null>(null);
  const problem = problems.find((p) => p.id === picked);

  const openCase = (id: ProblemId) => {
    window.dispatchEvent(new CustomEvent<ProblemId>(OPEN_CASE_EVENT, { detail: id }));
    document.getElementById("your-case")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div role="radiogroup" aria-label="What's the problem" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((p, i) => {
          const on = picked === p.id;
          const danger = p.kind === "urgent";
          return (
            <Reveal key={p.id} delay={i * 60} className="h-full">
              <button
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPicked(p.id)}
                className={`flex h-full w-full items-start justify-between gap-2 rounded-xl border bg-white px-4 py-3.5 text-left text-[14px] font-bold transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none ${
                  danger ? "text-red-800" : "text-ink"
                } ${on ? (danger ? "border-red-500 ring-2 ring-red-200" : "border-brand ring-2 ring-brand/30") : danger ? "border-red-200 hover:border-red-400" : "border-slate-200 hover:border-brand/60"}`}
              >
                {p.title}
                {on && <Check className={`h-4 w-4 shrink-0 animate-pop ${danger ? "text-red-600" : "text-gold"}`} strokeWidth={3} />}
              </button>
            </Reveal>
          );
        })}
      </div>

      <div aria-live="polite">
        {problem && (
          <div key={problem.id} className={`mt-5 animate-fade-up rounded-2xl border p-5 ${problem.kind === "urgent" ? "border-red-200 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
            <p className={`flex items-center gap-2 text-[15px] font-bold ${problem.kind === "urgent" ? "text-red-800" : "text-ink"}`}>
              {problem.kind === "urgent" ? <Siren className="h-5 w-5" /> : problem.kind === "signin" ? <KeyRound className="h-5 w-5 text-gold" /> : <LifeBuoy className="h-5 w-5 text-gold" />}
              {problem.heading}
            </p>
            <p className={`mt-2 max-w-3xl text-[13px] leading-relaxed ${problem.kind === "urgent" ? "text-red-900" : "text-slate-600"}`}>{problem.text}</p>
            {problem.tips.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-[13px] text-ink">
                {problem.tips.map((t, i) => (
                  <li key={t} className="flex animate-fade-up gap-2" style={{ animationDelay: `${i * 70}ms` }}>
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${problem.kind === "urgent" ? "text-red-600" : "text-emerald-600"}`} /> {t}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              {problem.kind === "signin" ? (
                <Link href="/account-security#recovery" className={primaryBtn}>
                  Go to secure account recovery <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button type="button" onClick={() => openCase(problem.id)} className={primaryBtn}>
                  {problem.kind === "urgent" ? "Report possible identity misuse" : problem.id === "disagree" ? "Ask for a review" : "Open a support case"} <ArrowRight className="h-4 w-4" />
                </button>
              )}
              {problem.kind === "urgent" ? (
                <Link href="/account-security" className={ghostBtn}>
                  Secure your account
                </Link>
              ) : problem.kind === "case" ? (
                <a href="#ways-to-verify" className={ghostBtn}>
                  Ways to provide your document
                </a>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
