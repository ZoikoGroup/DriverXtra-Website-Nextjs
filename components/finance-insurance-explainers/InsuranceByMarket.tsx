"use client";

import { useState, type FormEvent } from "react";
import { Info } from "lucide-react";
import UnitField, { parse } from "@/components/charging-energy/UnitField";
import { marketIds, markets, type MarketId } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** Market picker → what's compulsory and what the claim contribution is called, plus a worked "your share" example. */
export default function InsuranceByMarket() {
  const [id, setId] = useState<MarketId>("uk");
  const [repair, setRepair] = useState("2500");
  const [excess, setExcess] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ you: number; insurer: number; repair: number; excess: number } | null>(null);
  const m = markets[id];
  const money = (n: number) => `${m.currency}${Math.round(n).toLocaleString("en-GB")}`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = parse(repair);
    const x = parse(excess);
    const errs: Record<string, string> = {};
    if (r === null || !Number.isFinite(r) || r <= 0) errs.repair = "Enter a repair cost.";
    if (x === null || !Number.isFinite(x) || x < 0) errs.excess = `Enter your ${m.term}.`;
    setErrors(errs);
    if (Object.keys(errs).length) {
      setResult(null);
      return;
    }
    const you = Math.min(r!, x!);
    setResult({ you, insurer: r! - you, repair: r!, excess: x! });
  };

  return (
    <div className="mt-6">
      <div className="max-w-[240px]">
        <label htmlFor="ins-market" className="block text-[12px] font-semibold text-ink">
          Market
        </label>
        <select
          id="ins-market"
          value={id}
          onChange={(e) => {
            setId(e.target.value as MarketId);
            setResult(null);
            setErrors({});
          }}
          className={`${field} mt-1.5`}
        >
          {marketIds.map((k) => (
            <option key={k} value={k}>
              {markets[k].name}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-3 grid items-start gap-4 lg:grid-cols-2">
        <div key={id} className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
          <h3 className="text-[15px] font-bold text-ink">{m.name}</h3>
          <p className="mt-2 text-[14px] text-ink">{m.compulsory}</p>
          <p className="mt-2 text-[14px] text-ink">
            The amount you pay towards a claim is called the <span className="font-bold">{m.term}</span>.
          </p>
          <p className="mt-2 text-[11px] text-slate-500">General information — check current rules with {m.regulator}. Not legal advice.</p>
        </div>

        <form onSubmit={submit} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
          <p className="text-[12px] font-bold text-ink">Your share of a claim — example</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <UnitField id="ins-repair" label="Repair cost" unit={m.currency} prefix value={repair} onChange={setRepair} error={errors.repair} />
            <UnitField id="ins-excess" label={m.term[0].toUpperCase() + m.term.slice(1)} unit={m.currency} prefix value={excess} onChange={setExcess} error={errors.excess} />
          </div>
          <button type="submit" className="btn-shine mt-3 h-11 w-full rounded-full bg-navy text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            Work it out
          </button>
          <div aria-live="polite">
            {result && (
              <div key={`${result.repair}-${result.excess}-${id}`} className="animate-pop mt-4">
                <div className="flex h-3 overflow-hidden rounded-full bg-slate-100" aria-hidden>
                  <div className="h-full bg-brand transition-all duration-500" style={{ width: `${(result.you / result.repair) * 100}%` }} />
                  <div className="h-full bg-slate-400 transition-all duration-500" style={{ width: `${(result.insurer / result.repair) * 100}%` }} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-[13px]">
                  <div>
                    <dt className="flex items-center gap-1.5 text-slate-500">
                      <span className="h-2 w-2 rounded-full bg-brand" /> You pay
                    </dt>
                    <dd className="mt-0.5 text-xl font-extrabold text-ink">{money(result.you)}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-slate-500">
                      <span className="h-2 w-2 rounded-full bg-slate-400" /> The insurer pays
                    </dt>
                    <dd className="mt-0.5 text-xl font-extrabold text-ink">{money(result.insurer)}</dd>
                  </div>
                </dl>
                <p className="mt-3 flex items-start gap-2 text-[12px] text-slate-600">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  {result.insurer === 0
                    ? `The repair costs no more than your ${m.term}, so the insurer would pay nothing — and a claim could still affect future premiums.`
                    : `Assumes the claim is accepted and the repair is within your policy's limits. A claim can affect future premiums.`}
                </p>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
