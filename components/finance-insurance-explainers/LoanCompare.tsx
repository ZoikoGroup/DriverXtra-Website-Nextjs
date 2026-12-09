"use client";

import { useState, type FormEvent } from "react";
import { Info, RotateCcw } from "lucide-react";
import UnitField, { parse } from "@/components/charging-energy/UnitField";

type Option = { amount: string; apr: string; term: string; balloon: string };
type Calc = { monthly: number; total: number; interest: number; balloon: number; term: number; apr: number; amount: number };

const money = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/**
 * Monthly payment for an amortising loan with an optional final balloon.
 * APR is treated as an annual effective rate, converted to a monthly rate.
 */
function calc(amount: number, apr: number, term: number, balloon: number): Calc {
  const r = Math.pow(1 + apr / 100, 1 / 12) - 1;
  const monthly = r === 0 ? (amount - balloon) / term : ((amount - balloon / Math.pow(1 + r, term)) * r) / (1 - Math.pow(1 + r, -term));
  const total = monthly * term + balloon;
  return { monthly, total, interest: total - amount, balloon, term, apr, amount };
}

const initial: Record<"A" | "B", Option> = {
  A: { amount: "15000", apr: "", term: "36", balloon: "" },
  B: { amount: "15000", apr: "", term: "60", balloon: "" },
};

/** Compare two loans side by side using the user's own figures. Nothing is saved. */
export default function LoanCompare() {
  const [opts, setOpts] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ A: Calc; B: Calc } | null>(null);

  const set = (k: "A" | "B", f: keyof Option) => (v: string) => setOpts((o) => ({ ...o, [k]: { ...o[k], [f]: v } }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    const out: Partial<Record<"A" | "B", Calc>> = {};
    (["A", "B"] as const).forEach((k) => {
      const o = opts[k];
      const amount = parse(o.amount);
      const apr = parse(o.apr);
      const term = parse(o.term);
      const balloon = parse(o.balloon) ?? 0;
      if (amount === null || !Number.isFinite(amount) || amount <= 0) errs[`${k}amount`] = "Enter the amount borrowed.";
      if (apr === null || !Number.isFinite(apr) || apr < 0 || apr > 100) errs[`${k}apr`] = "Enter the APR from the offer.";
      if (term === null || !Number.isInteger(term) || term < 1 || term > 120) errs[`${k}term`] = "Enter 1–120 months.";
      if (!Number.isFinite(balloon) || balloon < 0) errs[`${k}balloon`] = "Enter an amount, or leave it blank.";
      else if (amount !== null && balloon >= amount) errs[`${k}balloon`] = "Must be less than the amount borrowed.";
      if (!Object.keys(errs).some((x) => x.startsWith(k))) out[k] = calc(amount!, apr!, term!, balloon);
    });
    setErrors(errs);
    setResult(Object.keys(errs).length ? null : (out as { A: Calc; B: Calc }));
  };

  const reset = () => {
    setOpts(initial);
    setErrors({});
    setResult(null);
  };

  const rows: { label: string; get: (c: Calc) => string; key?: keyof Calc }[] = [
    { label: "Monthly payment", get: (c) => money(c.monthly), key: "monthly" },
    { label: "Payments", get: (c) => `${c.term} × ${money(c.monthly)}` },
    { label: "Final balloon", get: (c) => (c.balloon ? money(c.balloon) : "None") },
    { label: "Total interest and charges", get: (c) => money(c.interest), key: "interest" },
    { label: "Total amount payable", get: (c) => money(c.total), key: "total" },
  ];

  const cheaper = result && Math.abs(result.A.total - result.B.total) >= 0.5 ? (result.A.total < result.B.total ? "A" : "B") : null;
  const lowerMonthly = result && Math.abs(result.A.monthly - result.B.monthly) >= 0.5 ? (result.A.monthly < result.B.monthly ? "A" : "B") : null;

  return (
    <form onSubmit={submit} noValidate className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
      <div className="grid gap-6 lg:grid-cols-2">
        {(["A", "B"] as const).map((k) => (
          <fieldset key={k}>
            <legend className="text-[12px] font-bold text-ink">Option {k}</legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              <UnitField id={`lc-${k}-amount`} label="Amount borrowed" unit="£" prefix value={opts[k].amount} onChange={set(k, "amount")} error={errors[`${k}amount`]} />
              <UnitField id={`lc-${k}-apr`} label="APR" unit="%" value={opts[k].apr} onChange={set(k, "apr")} error={errors[`${k}apr`]} />
              <UnitField id={`lc-${k}-term`} label="Term" unit="months" value={opts[k].term} onChange={set(k, "term")} error={errors[`${k}term`]} />
              <UnitField id={`lc-${k}-balloon`} label="Final balloon (optional)" unit="£" prefix value={opts[k].balloon} onChange={set(k, "balloon")} error={errors[`${k}balloon`]} />
            </div>
          </fieldset>
        ))}
      </div>
      <button
        type="submit"
        className="btn-shine mt-5 h-11 w-full rounded-full bg-brand text-[14px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(255,194,14,0.7)]"
      >
        Compare
      </button>

      <div aria-live="polite">
        {result && (
          <div key={`${result.A.total}-${result.B.total}`} className="animate-pop mt-5">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-[13px]">
                <caption className="sr-only">Option A and option B compared</caption>
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className="py-2.5 pr-3 font-semibold">
                      <span className="sr-only">Measure</span>
                    </th>
                    {(["A", "B"] as const).map((k) => (
                      <th key={k} scope="col" className="px-3 py-2.5 font-semibold text-ink">
                        Option {k}
                        <span className="block text-[11px] font-normal text-slate-500">
                          {money(result[k].amount)} · {result[k].apr}% APR · {result[k].term} months
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label} className="border-b border-slate-200 transition-colors hover:bg-slate-50">
                      <th scope="row" className={`py-2.5 pr-3 ${r.key === "total" ? "font-bold text-ink" : "font-normal text-slate-600"}`}>
                        {r.label}
                      </th>
                      {(["A", "B"] as const).map((k) => {
                        const best = (r.key === "total" && cheaper === k) || (r.key === "monthly" && lowerMonthly === k);
                        return (
                          <td key={k} className={`px-3 py-2.5 ${r.key === "total" ? "font-extrabold" : "font-semibold"} text-ink`}>
                            {r.get(result[k])}
                            {best && (
                              <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">{r.key === "total" ? "Lower total" : "Lower monthly"}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[12px] text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>
                {cheaper && lowerMonthly && cheaper !== lowerMonthly
                  ? `Option ${lowerMonthly} has the lower monthly payment, but option ${cheaper} costs ${money(Math.abs(result.A.total - result.B.total))} less in total. `
                  : cheaper
                    ? `Option ${cheaper} costs ${money(Math.abs(result.A.total - result.B.total))} less in total. `
                    : "Both options cost about the same in total. "}
                Estimates from the APR you entered, with equal monthly payments. A lender&apos;s figures can differ slightly because of fees and timing.
              </span>
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-3 inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition-colors hover:border-ink hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
