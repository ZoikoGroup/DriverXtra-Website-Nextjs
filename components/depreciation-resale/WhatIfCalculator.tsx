"use client";

import { useState, type FormEvent } from "react";
import { Gauge, RotateCcw, TrendingDown, TrendingUp } from "lucide-react";
import { gbp, valueKinds } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

type Kind = (typeof valueKinds)[number]["id"];
type Result = { paid: number; now: number; years: number; change: number; pct: number; yearly: number | null; kind: Kind };

const toNumber = (s: string) => Number(s.replace(/[£,\s]/g, ""));

/** Compare what you paid with a value now. Runs in the browser only — nothing is saved or sent. */
export default function WhatIfCalculator() {
  const [paid, setPaid] = useState("");
  const [bought, setBought] = useState("");
  const [now, setNow] = useState("");
  const [kind, setKind] = useState<Kind>("asking");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const p = toNumber(paid);
    const n = toNumber(now);
    const errs: Record<string, string> = {};
    if (!paid.trim() || !Number.isFinite(p) || p <= 0) errs.paid = "Enter what you paid, in pounds.";
    if (!now.trim() || !Number.isFinite(n) || n < 0) errs.now = "Enter the value now, in pounds.";

    let years = 0;
    if (!bought) errs.bought = "Choose the month you bought it.";
    else {
      const [yy, mm] = bought.split("-").map(Number);
      const today = new Date();
      const months = (today.getFullYear() - yy) * 12 + (today.getMonth() + 1 - mm);
      if (months < 0) errs.bought = "That date is in the future.";
      else years = months / 12;
    }

    setErrors(errs);
    if (Object.keys(errs).length) {
      setResult(null);
      return;
    }
    const change = n - p;
    // Yearly rate only makes sense over at least a year; compounded so it matches how values usually fall.
    const yearly = years >= 1 && n > 0 ? (Math.pow(n / p, 1 / years) - 1) * 100 : null;
    setResult({ paid: p, now: n, years, change, pct: (change / p) * 100, yearly, kind });
  };

  const reset = () => {
    setPaid("");
    setBought("");
    setNow("");
    setKind("asking");
    setErrors({});
    setResult(null);
  };

  const err = (k: string) => errors[k] && <p id={`wi-${k}-err`} className="mt-1 text-[11px] font-medium text-red-600">{errors[k]}</p>;
  const up = result && result.change > 0;
  const hint = valueKinds.find((v) => v.id === (result?.kind ?? kind))!.hint;
  const yearsText = (y: number) => (y < 1 ? `${Math.round(y * 12)} month${Math.round(y * 12) === 1 ? "" : "s"}` : `${y.toFixed(1)} years`);

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <form onSubmit={submit} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="wi-paid" className="block text-[12px] font-semibold text-ink">
              What you paid
            </label>
            <input
              id="wi-paid"
              inputMode="decimal"
              placeholder="£"
              value={paid}
              onChange={(e) => setPaid(e.target.value)}
              aria-invalid={!!errors.paid}
              aria-describedby={errors.paid ? "wi-paid-err" : undefined}
              className={`${field} mt-1.5 ${errors.paid ? "border-red-400" : ""}`}
            />
            {err("paid")}
          </div>
          <div>
            <label htmlFor="wi-bought" className="block text-[12px] font-semibold text-ink">
              When you bought it
            </label>
            <input
              id="wi-bought"
              type="month"
              value={bought}
              onChange={(e) => setBought(e.target.value)}
              aria-invalid={!!errors.bought}
              aria-describedby={errors.bought ? "wi-bought-err" : undefined}
              className={`${field} mt-1.5 ${errors.bought ? "border-red-400" : ""}`}
            />
            {err("bought")}
          </div>
          <div>
            <label htmlFor="wi-now" className="block text-[12px] font-semibold text-ink">
              Value now
            </label>
            <input
              id="wi-now"
              inputMode="decimal"
              placeholder="£"
              value={now}
              onChange={(e) => setNow(e.target.value)}
              aria-invalid={!!errors.now}
              aria-describedby={errors.now ? "wi-now-err" : "wi-now-hint"}
              className={`${field} mt-1.5 ${errors.now ? "border-red-400" : ""}`}
            />
            {errors.now ? err("now") : <p id="wi-now-hint" className="mt-1 text-[11px] text-slate-500">For example a quote you&apos;ve had.</p>}
          </div>
        </div>
        <div className="mt-3 max-w-[180px]">
          <label htmlFor="wi-kind" className="block text-[12px] font-semibold text-ink">
            That value is
          </label>
          <select id="wi-kind" value={kind} onChange={(e) => setKind(e.target.value as Kind)} className={`${field} mt-1.5`}>
            {valueKinds.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-shine mt-4 h-11 w-full rounded-full bg-navy text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
          Calculate
        </button>
      </form>

      <div aria-live="polite">
        {result ? (
          <div key={`${result.paid}-${result.now}-${result.years}-${result.kind}`} className="animate-pop rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold text-slate-500">Change in value</p>
                <p className="mt-1 flex items-center gap-2 text-3xl font-extrabold text-ink">
                  {up ? <TrendingUp className="h-6 w-6 text-emerald-600" aria-hidden /> : <TrendingDown className="h-6 w-6 text-slate-500" aria-hidden />}
                  {result.change === 0 ? "No change" : `${gbp(Math.abs(result.change))} ${up ? "higher" : "lower"}`}
                </p>
                <p className="mt-1 text-[13px] text-slate-600">
                  {Math.abs(result.pct).toFixed(1)}% {up ? "higher" : "lower"} than the {gbp(result.paid)} you paid, over {yearsText(result.years)}.
                </p>
              </div>
              <button type="button" onClick={reset} className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition-colors hover:border-ink hover:text-ink">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
              </button>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-[13px]">
              <div>
                <dt className="text-slate-500">Yearly rate</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {result.yearly === null
                    ? "Needs at least a year"
                    : `${Math.abs(result.yearly).toFixed(1)}% a year ${result.yearly < 0 ? "lower" : "higher"}`}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Value now</dt>
                <dd className="mt-0.5 font-semibold text-ink">{gbp(result.now)}</dd>
              </div>
            </dl>
            <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-[12px] text-slate-600">
              {hint} The yearly rate is compounded and assumes an even fall each year — real values usually drop fastest early on.
            </p>
          </div>
        ) : (
          <div className="flex min-h-[120px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-[13px] text-slate-500 transition-colors hover:border-slate-400">
            <Gauge className="h-5 w-5 text-slate-400" aria-hidden />
            <p className="mt-2">See the change in value and the yearly rate.</p>
          </div>
        )}
      </div>
    </div>
  );
}
