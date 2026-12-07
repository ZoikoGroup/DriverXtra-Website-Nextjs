"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { CheckCircle2, CircleSlash, FileText, TriangleAlert } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { regions, type RegionName } from "@/lib/region";
import { ruleFor, rules, statusLabel } from "./data";

const field =
  "h-11 w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

type Result = { item: string; market: RegionName } | null;

/** Quick pre-listing guide. It isn't approval — every listing is checked again when published. */
export default function ListingCheck() {
  const [item, setItem] = useState("");
  const [market, setMarket] = useState<RegionName>("United Kingdom");
  const [result, setResult] = useState<Result>(null);
  const [tried, setTried] = useState(false);

  const check = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (item) setResult({ item, market });
  };

  const rule = result && result.item !== "other" ? rules.find((r) => r.id === result.item) : undefined;
  const applied = rule && result ? ruleFor(rule, result.market) : undefined;

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <Reveal direction="right">
        <form onSubmit={check} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="lc-item" className="block text-[12px] font-semibold text-ink">
                What are you listing?
              </label>
              <select
                id="lc-item"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                aria-invalid={tried && !item}
                className={`${field} mt-1.5 ${tried && !item ? "border-red-500" : "border-slate-300"}`}
              >
                <option value="">Choose</option>
                {rules.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title}
                  </option>
                ))}
                <option value="other">Something else</option>
              </select>
            </div>
            <div>
              <label htmlFor="lc-market" className="block text-[12px] font-semibold text-ink">
                Where?
              </label>
              <select id="lc-market" value={market} onChange={(e) => setMarket(e.target.value as RegionName)} className={`${field} mt-1.5 border-slate-300`}>
                {regions.map((r) => (
                  <option key={r.code}>{r.name}</option>
                ))}
              </select>
            </div>
          </div>
          {tried && !item && <p className="mt-1.5 animate-fade-up text-[12px] font-medium text-red-700">Choose what you&apos;re listing.</p>}
          <button
            type="submit"
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-navy text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.6)]"
          >
            Check
          </button>
        </form>
      </Reveal>

      <Reveal direction="left" delay={150}>
        <div className="group relative aspect-[8/5] overflow-hidden rounded-2xl">
          <Image
            src="/images/prohibited-content/check-black-saloon.webp"
            alt="A black saloon car driving on a motorway"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div aria-live="polite" className="mt-3">
          {!result ? (
            <div className="grid place-items-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 px-4 py-8 text-center text-[13px] text-slate-500">
              <FileText className="h-5 w-5" />
              See how the policy would treat this item.
            </div>
          ) : rule && applied ? (
            <div
              key={`${result.item}-${result.market}`}
              className={`animate-fade-up rounded-2xl border p-5 ${applied.status === "not-allowed" ? "border-red-200 bg-red-50" : "border-amber-200 bg-amber-50"}`}
            >
              <p className={`flex items-center gap-2 text-[15px] font-bold ${applied.status === "not-allowed" ? "text-red-800" : "text-amber-800"}`}>
                {applied.status === "not-allowed" ? <CircleSlash className="h-5 w-5 animate-pop" /> : <TriangleAlert className="h-5 w-5 animate-pop" />}
                {statusLabel[applied.status]} in {result.market}
              </p>
              <p className="mt-2 text-[13px] text-ink">{applied.summary}</p>
              <p className="mt-2 text-[13px] text-slate-700">
                <strong className="font-semibold text-ink">{applied.status === "not-allowed" ? "Instead:" : "To list it:"}</strong> {rule.instead}
              </p>
              <p className="mt-3 text-[11px] text-slate-500">A guide only — not approval. The listing is checked again when published.</p>
            </div>
          ) : (
            <div key={`other-${result.market}`} className="animate-fade-up rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <p className="flex items-center gap-2 text-[15px] font-bold text-emerald-800">
                <CheckCircle2 className="h-5 w-5 animate-pop" /> Usually allowed in {result.market}
              </p>
              <p className="mt-2 text-[13px] text-ink">Most items aren&apos;t restricted. Describe it accurately, with real photos, the true condition and the full price.</p>
              <p className="mt-3 text-[11px] text-slate-500">A guide only — not approval. The listing is checked again when published.</p>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
