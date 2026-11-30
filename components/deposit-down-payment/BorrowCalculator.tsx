"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, CreditCard, Info } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { hrefFor } from "@/lib/navigation";
import { Field, Placeholder, Tick, card, gbp, inputBase, num } from "@/components/finance-tools/LoanEstimator";
import { addOnChoices, feeHandling, feeItems, type AddOnChoice, type FeeHandling } from "./data";

type Fee = { how: FeeHandling; amount: string };
type Result = {
  borrow: number;
  upfront: number;
  steps: { title: string; value: number; detail: string }[];
  unknown: string[];
  negativeEquity: number;
  downPct: number | null;
};

const selectCls = `${inputBase} cursor-pointer appearance-none border-slate-300 px-3 pr-9`;

function Radio<T extends string>({ name, legend, options, value, onChange, error }: { name: string; legend: string; options: readonly T[]; value: T | null; onChange: (v: T) => void; error?: string }) {
  return (
    <fieldset className="mt-5">
      <legend className="text-[12px] font-semibold text-ink">{legend}</legend>
      <div className="mt-2 space-y-1.5">
        {options.map((o) => (
          <label key={o} className="group flex cursor-pointer items-center gap-3 text-[13px] text-ink">
            <input type="radio" name={name} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
            <span
              className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50 ${
                value === o ? "border-ink" : error ? "border-red-400" : "border-slate-400 group-hover:border-ink"
              }`}
            >
              {value === o && <span className="h-2 w-2 animate-pop rounded-full bg-ink" />}
            </span>
            {o}
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 animate-fade-up text-xs text-red-600">{error}</p>}
    </fieldset>
  );
}

/** Works out the amount to borrow and the cash due at signing, keeping unknown items visible instead of counting them as zero. */
export default function BorrowCalculator() {
  const [price, setPrice] = useState("");
  const [includes, setIncludes] = useState<"No — taxes and fees are extra" | "Yes — it's the total “out-the-door” price" | null>(null);
  const [down, setDown] = useState("");
  const [fees, setFees] = useState<Fee[]>(feeItems.map(() => ({ how: "Unknown", amount: "" })));
  const [addOn, setAddOn] = useState<AddOnChoice | null>(null);
  const [addOnAmount, setAddOnAmount] = useState("");
  const [addOnHow, setAddOnHow] = useState<"Financed" | "Paid up front">("Financed");
  const [trading, setTrading] = useState(false);
  const [trade, setTrade] = useState({ value: "", payoff: "" });
  const [incentive, setIncentive] = useState("");
  const [documented, setDocumented] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  const clear = (k: string) => setErrors((e) => ({ ...e, [k]: "" }));
  const opt = (s: string) => (Number.isFinite(num(s)) ? num(s) : 0);
  const extras = includes?.startsWith("No");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = num(price);
    const next: Record<string, string> = {};
    if (!(p > 0)) next.price = "Enter the purchase price.";
    if (!includes) next.includes = "Choose whether the price includes taxes and fees.";
    if (!addOn) next.addOn = "Choose an option for add-ons.";
    if (addOn === "I'm adding some" && !(num(addOnAmount) > 0)) next.addOnAmount = "Enter the add-on total.";
    if (extras) fees.forEach((f, i) => f.how !== "Unknown" && !Number.isFinite(num(f.amount)) && (next[`fee${i}`] = "Enter an amount or mark it unknown."));
    if (opt(down) > p && p > 0) next.down = "Cash down is more than the price.";
    setErrors(next);
    if (Object.values(next).some(Boolean)) return setResult(null);

    const unknown: string[] = [];
    let financedFees = 0;
    let upfrontFees = 0;
    if (extras) {
      fees.forEach((f, i) => {
        if (f.how === "Unknown") unknown.push(feeItems[i]);
        else if (f.how === "Financed") financedFees += num(f.amount);
        else upfrontFees += num(f.amount);
      });
    }
    const addOnTotal = addOn === "I'm adding some" ? num(addOnAmount) : 0;
    if (addOn === "Not sure yet") unknown.push("Optional add-ons");
    const financedAddOns = addOnHow === "Financed" ? addOnTotal : 0;
    const upfrontAddOns = addOnHow === "Paid up front" ? addOnTotal : 0;

    const cash = opt(down);
    const equity = trading ? opt(trade.value) - opt(trade.payoff) : 0;
    const rebate = documented ? opt(incentive) : 0;
    if (!documented && opt(incentive) > 0) unknown.push(`Incentive of ${gbp(opt(incentive), 0)} — not confirmed at the point of sale`);

    const vehicleCost = p + financedFees + upfrontFees + addOnTotal;
    const upfront = cash + upfrontFees + upfrontAddOns;
    const borrow = vehicleCost - upfront - equity - rebate;

    setResult({
      borrow,
      upfront,
      negativeEquity: Math.max(0, -equity),
      downPct: p > 0 && cash > 0 ? (cash / p) * 100 : null,
      unknown,
      steps: [
        { title: "Vehicle cost", value: vehicleCost, detail: [`price ${gbp(p, 0)}`, financedFees + upfrontFees ? `fees ${gbp(financedFees + upfrontFees, 0)}` : "", addOnTotal ? `add-ons ${gbp(addOnTotal, 0)}` : "", !extras ? "taxes and fees included" : ""].filter(Boolean).join(" · ") },
        { title: "Paid up front", value: -upfront, detail: [cash ? `cash down ${gbp(cash, 0)}` : "no cash down", upfrontFees ? `fees ${gbp(upfrontFees, 0)}` : "", upfrontAddOns ? `add-ons ${gbp(upfrontAddOns, 0)}` : ""].filter(Boolean).join(" · ") },
        {
          title: equity < 0 ? "Negative trade-in equity" : "Trade-in equity",
          value: -equity,
          detail: trading ? `worth ${gbp(opt(trade.value), 0)} − owed ${gbp(opt(trade.payoff), 0)}` : "no trade-in",
        },
        ...(rebate ? [{ title: "Documented incentive", value: -rebate, detail: "applied at the point of sale" }] : []),
      ],
    });
  };

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.1fr_1fr]">
      <Reveal>
        <form noValidate onSubmit={submit} className={card}>
          <Field id="dp-price" label="Purchase price" prefix="£" value={price} onChange={(v) => (setPrice(v), clear("price"))} error={errors.price} hint="Your estimate or the seller's figure — not an offer." />

          <Radio
            name="dp-includes"
            legend="Does that price include taxes and fees?"
            options={["No — taxes and fees are extra", "Yes — it's the total “out-the-door” price"] as const}
            value={includes}
            onChange={(v) => (setIncludes(v), clear("includes"))}
            error={errors.includes}
          />

          <Field id="dp-down" label="Cash down payment" prefix="£" value={down} onChange={(v) => (setDown(v), clear("down"))} error={errors.down} hint="Your estimate. Keep enough for emergencies." className="mt-5" />

          {extras && (
            <fieldset className="mt-5 animate-fade-up">
              <legend className="text-[12px] font-semibold text-ink">Taxes and fees</legend>
              <p className="mt-1 text-[13px] text-slate-600">For each, say whether it&apos;s financed, paid up front, or unknown. Unknown is never treated as zero.</p>
              <div className="mt-3 space-y-2">
                {feeItems.map((item, i) => (
                  <div key={item} className="grid grid-cols-2 items-start gap-2 sm:grid-cols-[1.2fr_1fr_1fr]">
                    <span className="col-span-2 text-[12px] font-semibold text-ink sm:col-span-1 sm:pt-3">{item}</span>
                    <span className="relative block">
                      <select
                        aria-label={`${item}: how it's paid`}
                        value={fees[i].how}
                        onChange={(e) => {
                          const how = e.target.value as FeeHandling;
                          setFees((f) => f.map((x, j) => (j === i ? { how, amount: how === "Unknown" ? "" : x.amount } : x)));
                          clear(`fee${i}`);
                        }}
                        className={selectCls}
                      >
                        {feeHandling.map((h) => (
                          <option key={h}>{h}</option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    </span>
                    <Field
                      id={`dp-fee-${i}`}
                      label={`${item} amount`}
                      prefix="£"
                      value={fees[i].amount}
                      disabled={fees[i].how === "Unknown"}
                      onChange={(v) => (setFees((f) => f.map((x, j) => (j === i ? { ...x, amount: v } : x))), clear(`fee${i}`))}
                      error={errors[`fee${i}`]}
                      className="[&>label]:sr-only [&>span]:mt-0"
                    />
                  </div>
                ))}
              </div>
            </fieldset>
          )}
          {includes && !extras && <p className="mt-3 animate-fade-up text-[12px] text-slate-500">Taxes and fees are included in the price, so they aren&apos;t listed separately.</p>}

          <Radio name="dp-addons" legend="Optional add-ons (warranty, GAP, service plan)" options={addOnChoices} value={addOn} onChange={(v) => (setAddOn(v), clear("addOn"))} error={errors.addOn} />
          {addOn === "I'm adding some" && (
            <div className="mt-3 grid animate-fade-up gap-3 sm:grid-cols-2">
              <Field id="dp-addon-amount" label="Add-on total" prefix="£" value={addOnAmount} onChange={(v) => (setAddOnAmount(v), clear("addOnAmount"))} error={errors.addOnAmount} />
              <div>
                <label htmlFor="dp-addon-how" className="text-[12px] font-semibold text-ink">
                  How you&apos;ll pay for them
                </label>
                <span className="relative mt-1.5 block">
                  <select id="dp-addon-how" value={addOnHow} onChange={(e) => setAddOnHow(e.target.value as typeof addOnHow)} className={selectCls}>
                    <option>Financed</option>
                    <option>Paid up front</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                </span>
              </div>
            </div>
          )}

          <div className="mt-5">
            <Tick checked={trading} onChange={() => setTrading((t) => !t)}>
              I have a vehicle to trade in
            </Tick>
            {trading && (
              <div className="mt-3 grid animate-fade-up gap-3 sm:grid-cols-2">
                <Field id="dp-trade" label="Trade-in value" prefix="£" value={trade.value} onChange={(v) => setTrade((t) => ({ ...t, value: v }))} hint="The written offer, if you have one." />
                <Field id="dp-payoff" label="Amount still owed" prefix="£" value={trade.payoff} onChange={(v) => setTrade((t) => ({ ...t, payoff: v }))} hint="Your lender's settlement figure." />
              </div>
            )}
          </div>

          <Field id="dp-incentive" label="Incentive or rebate (optional)" prefix="£" value={incentive} onChange={setIncentive} className="mt-5" />
          <div className="mt-3">
            <Tick checked={documented} onChange={() => setDocumented((d) => !d)}>
              It&apos;s documented and applied at the point of sale
            </Tick>
          </div>

          <button
            type="submit"
            className="btn-shine mt-6 h-11 w-full rounded-full bg-brand text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]"
          >
            Show what I might borrow
          </button>
        </form>
      </Reveal>

      <Reveal direction="left" delay={150} className="lg:sticky lg:top-32">
        <div aria-live="polite">
          {!result ? (
            <Placeholder icon={CreditCard}>Enter a price, your cash down and how taxes and fees are paid to see what you might borrow and what&apos;s due up front.</Placeholder>
          ) : (
            <div key={`${result.borrow}-${result.upfront}`} className={`animate-fade-up ${card}`}>
              <p className="text-[12px] font-semibold tracking-wide text-slate-500 uppercase">Your estimate — not an offer</p>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-center">
                <div className="rounded-lg bg-brand-light px-2 py-3">
                  <dt className="text-[11px] text-slate-600">You might borrow</dt>
                  <dd className="mt-0.5 text-[20px] font-extrabold text-ink">{gbp(Math.max(0, result.borrow), 0)}</dd>
                </div>
                <div className="rounded-lg bg-slate-50 px-2 py-3 transition-colors hover:bg-brand-light">
                  <dt className="text-[11px] text-slate-600">Due up front</dt>
                  <dd className="mt-0.5 text-[20px] font-extrabold text-ink">{gbp(result.upfront, 0)}</dd>
                </div>
              </dl>
              {result.borrow <= 0 && (
                <p className="mt-3 animate-fade-up rounded-lg bg-emerald-50 px-3 py-2 text-[13px] text-emerald-800">Nothing to finance — your cash, trade-in equity and incentive cover the cost you entered.</p>
              )}
              {result.downPct !== null && <p className="mt-2 text-[12px] text-slate-500">Cash down is {result.downPct.toFixed(1)}% of the purchase price.</p>}

              <ol className="mt-4 space-y-2">
                {result.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3 rounded-lg border border-slate-100 px-3 py-2.5 transition-colors hover:border-brand/50">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-[11px] font-bold text-brand">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="flex justify-between gap-2 text-[13px] font-semibold text-ink">
                        {s.title}
                        <span className={s.value < 0 ? "text-emerald-700" : "text-ink"}>
                          {s.value < 0 ? "−" : s.value > 0 && i > 0 ? "+" : ""}
                          {gbp(Math.abs(s.value), 0)}
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-500">{s.detail}</p>
                    </div>
                  </li>
                ))}
                <li className="flex gap-3 rounded-lg bg-slate-50 px-3 py-2.5">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-[11px] font-bold text-ink">{result.steps.length + 1}</span>
                  <p className="flex flex-1 justify-between text-[13px] font-bold text-ink">
                    What you may borrow <span>{gbp(Math.max(0, result.borrow), 0)}</span>
                  </p>
                </li>
              </ol>

              {result.negativeEquity > 0 && (
                <p className="mt-3 flex gap-2 rounded-lg bg-amber-50 px-3 py-2 text-[12px] text-amber-900">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> You owe {gbp(result.negativeEquity, 0)} more than your trade-in is worth. That amount is added to what you borrow.
                </p>
              )}
              {result.unknown.length > 0 && (
                <div className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-[12px] text-slate-700">
                  <p className="font-semibold text-ink">Unknown — not counted</p>
                  <ul className="mt-1 space-y-0.5">
                    {result.unknown.map((u) => (
                      <li key={u}>· {u}</li>
                    ))}
                  </ul>
                  <p className="mt-1 text-slate-500">The real amount may be higher once these are known.</p>
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={hrefFor("APR & Interest Guide")} className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-ink">
                  See the monthly cost
                </Link>
                <Link href={hrefFor("Get Pre-Qualified")} className="inline-flex h-9 items-center rounded-full border border-slate-300 px-4 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink">
                  Get Pre-Qualified
                </Link>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
