"use client";

import { useState, type FormEvent } from "react";
import { CreditCard } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { useMarket } from "@/components/insurance-market/MarketContext";
import { excessTypes, type ExcessType } from "./data";

type Result = { youPay: number; insurerPays: number; noClaim: boolean } | "unknown" | "missing";

const input =
  "h-10 w-full rounded-lg border border-slate-300 bg-white text-[13px] text-ink transition-colors hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none";

function NumberField({ label, prefix, suffix, value, onChange }: { label: string; prefix?: string; suffix?: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-[12px] font-bold text-ink">{label}</span>
      <span className="relative mt-1.5 block">
        {prefix && <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[13px] text-slate-500">{prefix}</span>}
        <input
          type="number"
          inputMode="decimal"
          min={0}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${input} ${prefix ? "pl-7" : "pl-3"} ${suffix ? "pr-8" : "pr-3"}`}
        />
        {suffix && <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[13px] text-slate-500">{suffix}</span>}
      </span>
    </label>
  );
}

export default function ExcessExample() {
  const { symbol, costTerm } = useMarket();
  const [type, setType] = useState<ExcessType>("Fixed amount");
  const [repair, setRepair] = useState("");
  const [fixed, setFixed] = useState("");
  const [percent, setPercent] = useState("");
  const [minimum, setMinimum] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const money = (n: number) => `${symbol}${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (type === "I don't know") return setResult("unknown");
    const cost = parseFloat(repair);
    const excess = type === "Fixed amount" ? parseFloat(fixed) : Math.max((cost * parseFloat(percent)) / 100, parseFloat(minimum) || 0);
    if (!(cost > 0) || !(excess >= 0)) return setResult("missing");
    const youPay = Math.min(excess, cost);
    setResult({ youPay, insurerPays: cost - youPay, noClaim: excess >= cost });
  };

  return (
    <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
      <Reveal direction="right">
        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <fieldset className="rounded-xl border border-slate-200 p-3">
            <legend className="px-1 text-[12px] font-bold text-ink capitalize">Type of {costTerm}</legend>
            <div className="flex flex-wrap gap-2">
              {excessTypes.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={type === t}
                  onClick={() => {
                    setType(t);
                    setResult(null);
                  }}
                  className={`h-8 rounded-full border px-3.5 text-[12px] font-semibold transition-all duration-300 ${
                    type === t ? "border-navy bg-navy text-white" : "border-slate-300 text-ink hover:border-brand hover:bg-brand-light"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          {type !== "I don't know" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <NumberField label="Example repair cost" prefix={symbol} value={repair} onChange={setRepair} />
              {type === "Fixed amount" ? (
                <NumberField label={`Your ${costTerm}`} prefix={symbol} value={fixed} onChange={setFixed} />
              ) : (
                <>
                  <NumberField label={`Your ${costTerm}`} suffix="%" value={percent} onChange={setPercent} />
                  <NumberField label="Minimum, if any" prefix={symbol} value={minimum} onChange={setMinimum} />
                </>
              )}
            </div>
          )}

          <button
            type="submit"
            className="h-10 w-full rounded-full bg-navy text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-ink"
          >
            Show example
          </button>
        </form>
      </Reveal>

      <Reveal direction="left" delay={120}>
        <div aria-live="polite">
          {result && typeof result === "object" ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-[12px] text-slate-500">You may pay</p>
                  <p className="mt-1 text-xl font-extrabold text-ink">{money(result.youPay)}</p>
                </div>
                <div className="rounded-xl bg-brand-light p-4">
                  <p className="text-[12px] text-slate-500">Insurer may pay</p>
                  <p className="mt-1 text-xl font-extrabold text-ink">{money(result.insurerPays)}</p>
                </div>
              </div>
              {result.noClaim && (
                <p className="mt-3 text-[12px] leading-relaxed text-amber-700">The repair costs no more than your {costTerm}, so a claim may not pay anything.</p>
              )}
              <p className="mt-3 text-[11px] text-slate-500">An illustration only. Limits, other excesses and the insurer&apos;s assessment can change the real split.</p>
            </div>
          ) : (
            <div className="grid min-h-48 place-items-center rounded-2xl border border-dashed border-slate-300 p-6 text-center">
              <div>
                <CreditCard className="mx-auto h-5 w-5 text-slate-400" />
                <p className="mx-auto mt-2 max-w-xs text-[12px] leading-relaxed text-slate-500">
                  {result === "unknown"
                    ? `Your ${costTerm} is shown in your policy schedule — sometimes with separate amounts for young or inexperienced drivers.`
                    : result === "missing"
                      ? `Enter a repair cost and your ${costTerm} to see an example.`
                      : "Enter an example to see a possible split."}
                </p>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
