"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Check, Globe, RotateCcw } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { regions, type RegionName } from "@/lib/region";
import { evaluate, items, methods, sellers, statuses, type CheckResult, type Item, type Method, type Seller } from "./data";

const field = "h-11 w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

type Answers = { market: RegionName | ""; seller: Seller | ""; item: Item | ""; how: Method | "" };
const empty: Answers = { market: "", seller: "", item: "", how: "" };

/** Four questions → an illustrative status from rule pack LC-DEMO-0.1. No personal details are asked for. */
export default function SituationChecker() {
  const [a, setA] = useState<Answers>(empty);
  const [tried, setTried] = useState(false);
  const [result, setResult] = useState<(CheckResult & { market: RegionName }) | null>(null);

  const missing = (Object.keys(a) as (keyof Answers)[]).filter((k) => !a[k]);
  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => {
    setA((p) => ({ ...p, [k]: v }));
    setResult(null);
  };

  const check = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (missing.length || !a.market || !a.seller || !a.item || !a.how) return;
    setResult({ ...evaluate(a.market, a.seller, a.item, a.how), market: a.market });
  };

  const select = <K extends keyof Answers>(k: K, id: string, label: string, options: readonly string[]) => (
    <div>
      <label htmlFor={id} className="block text-[12px] font-semibold text-ink">
        {label}
      </label>
      <select
        id={id}
        value={a[k]}
        onChange={(e) => set(k, e.target.value as Answers[K])}
        aria-invalid={tried && !a[k]}
        className={`${field} mt-1.5 ${tried && !a[k] ? "border-red-500" : "border-slate-300"}`}
      >
        <option value="">Choose</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );

  const s = result ? statuses.find((x) => x.id === result.status)! : null;

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <Reveal direction="right">
        <form onSubmit={check} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
          <div className="grid gap-3 sm:grid-cols-3">
            {select(
              "market",
              "lc-market",
              "Listing market",
              regions.map((r) => r.name),
            )}
            {select("seller", "lc-seller", "Seller", sellers)}
            {select("item", "lc-item", "What's being sold", items)}
            {select("how", "lc-how", "How", methods)}
          </div>
          {tried && missing.length > 0 && <p className="mt-2 animate-fade-up text-[12px] font-medium text-red-700">Choose all four to see the result.</p>}
          <button
            type="submit"
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-navy text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.6)]"
          >
            Check
          </button>
          {result && (
            <button
              type="button"
              onClick={() => {
                setA(empty);
                setResult(null);
                setTried(false);
              }}
              className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 transition-colors hover:text-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Start again
            </button>
          )}
        </form>
      </Reveal>

      <Reveal direction="left" delay={150}>
        <div className="group relative aspect-[8/5] overflow-hidden rounded-2xl">
          <Image
            src="/images/local-compliance/checker-signing.webp"
            alt="A person signing a paper document with a pen"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div aria-live="polite" className="mt-3">
          {result && s ? (
            <div key={JSON.stringify(a)} className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-5">
              <p className={`flex items-center gap-2 text-[16px] font-bold ${s.tone}`}>
                <span className={`h-2.5 w-2.5 animate-pop rounded-full ${s.dot}`} /> {s.label}
              </p>
              <p className="mt-1 text-[13px] text-slate-600">{s.meaning}</p>
              {result.reasons.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-[13px] text-ink">
                  {result.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              )}
              {result.needs.length > 0 && (
                <>
                  <p className="mt-3 text-[12px] font-bold tracking-wide text-slate-500 uppercase">You&apos;d need to show</p>
                  <ul className="mt-1.5 space-y-1 text-[13px] text-ink">
                    {result.needs.map((n, i) => (
                      <li key={n} className="flex animate-fade-up gap-2" style={{ animationDelay: `${i * 60}ms` }}>
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {n}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="mt-3 text-[11px] text-slate-500">Rule pack LC-DEMO-0.1 · {result.market} isn&apos;t a confirmed market · general guidance, not legal advice.</p>
            </div>
          ) : (
            <div className="grid place-items-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 px-4 py-8 text-center text-[13px] text-slate-500">
              <Globe className="h-5 w-5" />
              Choose all four to see the result.
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
