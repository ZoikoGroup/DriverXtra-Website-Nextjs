"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Gauge, Info, Plus, Trash2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import ChipGroup from "@/components/ev-finance/ChipGroup";
import { terms } from "@/components/ev-finance/data";
import { Field, Placeholder, card, gbp, inputBase, num } from "@/components/finance-tools/LoanEstimator";
import { hrefFor } from "@/lib/navigation";
import { labels, priceSources, structureChoices, structureNotes, vehicleClasses, type StructureChoice } from "./data";

type Line = { id: number; cls: string; qty: string; price: string; upfit: string; source: string };
const MAX_LINES = 10;
const selectCls = `${inputBase} cursor-pointer appearance-none border-slate-300 px-3 pr-9`;
const box = "rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_24px_48px_-32px_rgba(15,23,42,0.35)] sm:p-5";

let nextId = 2;
const newLine = (id: number): Line => ({ id, cls: vehicleClasses[0], qty: "", price: "", upfit: "", source: priceSources[0].value });

function Select({ id, label, value, onChange, options }: { id: string; label: string; value: string; onChange: (v: string) => void; options: readonly string[] }) {
  return (
    <div>
      <label htmlFor={id} className="text-[12px] font-semibold text-ink">
        {label}
      </label>
      <span className="relative mt-1.5 block">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={selectCls}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
    </div>
  );
}

function Label({ kind }: { kind: keyof typeof labels }) {
  const l = labels[kind];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${l.tone}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${l.dot}`} />
      {l.label}
    </span>
  );
}

const sourceLabel = (source: string) => priceSources.find((s) => s.value === source)?.label ?? "assumption";

/** Fleet builder + finance cost illustration; the loan can start from the fleet subtotal. */
export default function FleetPlanner() {
  const [lines, setLines] = useState<Line[]>([newLine(1)]);
  const [structure, setStructure] = useState<StructureChoice | null>(null);
  const [loan, setLoan] = useState({ amount: "", deposit: "", balloon: "", apr: "" });
  const [term, setTerm] = useState(48);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ financed: number; monthly: number; total: number; interest: number; balloon: number; perVehicle: number | null; term: number; apr: number } | null>(null);

  const update = (id: number, patch: Partial<Line>) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));

  // A line is complete when quantity is set and, unless the price is unknown, a price too.
  const evaluated = lines.map((l) => {
    const unknown = sourceLabel(l.source) === "unknown";
    const qty = num(l.qty);
    const price = num(l.price);
    const upfit = Number.isFinite(num(l.upfit)) ? num(l.upfit) : 0;
    const complete = Number.isInteger(qty) && qty > 0 && (unknown || price > 0);
    return { ...l, unknown, qtyN: qty, complete, total: complete && !unknown ? qty * (price + upfit) : 0 };
  });
  const allComplete = evaluated.every((l) => l.complete);
  const subtotal = evaluated.reduce((t, l) => t + l.total, 0);
  const vehicles = evaluated.reduce((t, l) => t + (l.complete ? l.qtyN : 0), 0);
  const unknownLines = evaluated.filter((l) => l.unknown && l.complete);
  const expiredLines = evaluated.filter((l) => sourceLabel(l.source) === "expired" && l.complete);
  const pricedVehicles = vehicles - unknownLines.reduce((t, l) => t + l.qtyN, 0);

  const setL = (k: keyof typeof loan) => (v: string) => {
    setLoan((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = num(loan.amount);
    const deposit = Number.isFinite(num(loan.deposit)) ? num(loan.deposit) : 0;
    const balloon = Number.isFinite(num(loan.balloon)) ? num(loan.balloon) : 0;
    const apr = num(loan.apr);
    const next: Record<string, string> = {};
    if (!(amount > 0)) next.amount = "Enter the amount to finance.";
    else if (deposit >= amount) next.deposit = "The deposit must be less than the amount.";
    else if (balloon >= amount - deposit) next.balloon = "The balloon must be less than the amount financed.";
    if (!(apr >= 0 && apr <= 99)) next.apr = "Enter an example APR from 0 to 99.";
    setErrors(next);
    if (Object.keys(next).length) return setResult(null);

    const financed = amount - deposit;
    const r = apr / 1200;
    // Standard annuity with a final balloon: the balloon's present value is taken off before amortising.
    const monthly = r === 0 ? (financed - balloon) / term : ((financed - balloon / Math.pow(1 + r, term)) * r) / (1 - Math.pow(1 + r, -term));
    const total = monthly * term + balloon;
    setResult({ financed, monthly, total, interest: total - financed, balloon, perVehicle: allComplete && vehicles > 0 ? monthly / vehicles : null, term, apr });
  };

  return (
    <>
      <section id="fleet-builder" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Fleet builder" title="Build your fleet" description="Add a line for each type of vehicle. All figures are your own estimates." />
          <Reveal delay={150}>
            <div className={`mt-8 ${box}`}>
              <div className="space-y-3">
                {evaluated.map((l, i) => (
                  <fieldset key={l.id} className="animate-fade-up rounded-xl border border-slate-200 p-3 transition-colors hover:border-slate-300 sm:p-4">
                    <legend className="flex items-center gap-2 px-1 text-[12px] font-semibold text-ink">
                      Line {i + 1} <Label kind={sourceLabel(l.source)} />
                    </legend>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_0.8fr_1fr_1fr_1.1fr_auto] lg:items-start">
                      <Select id={`fl-${l.id}-cls`} label="Vehicle class" value={l.cls} onChange={(v) => update(l.id, { cls: v })} options={vehicleClasses} />
                      <Field id={`fl-${l.id}-qty`} label="Quantity" value={l.qty} onChange={(v) => update(l.id, { qty: v.replace(/\D/g, "").slice(0, 4) })} />
                      <Field id={`fl-${l.id}-price`} label="Price per vehicle" prefix="£" value={l.unknown ? "" : l.price} disabled={l.unknown} onChange={(v) => update(l.id, { price: v })} />
                      <Field id={`fl-${l.id}-upfit`} label="Upfit per vehicle (optional)" prefix="£" value={l.unknown ? "" : l.upfit} disabled={l.unknown} onChange={(v) => update(l.id, { upfit: v })} />
                      <Select id={`fl-${l.id}-src`} label="Price source" value={l.source} onChange={(v) => update(l.id, { source: v })} options={priceSources.map((s) => s.value)} />
                      {lines.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setLines((ls) => ls.filter((x) => x.id !== l.id))}
                          aria-label={`Remove line ${i + 1}`}
                          className="grid h-11 w-11 place-items-center self-end rounded-full text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    {l.complete && !l.unknown && (
                      <p className="mt-2 text-[12px] text-slate-600">
                        {l.qtyN} × {l.cls.toLowerCase()} = <strong className="text-ink">{gbp(l.total, 0)}</strong>
                      </p>
                    )}
                  </fieldset>
                ))}
              </div>
              <button
                type="button"
                disabled={lines.length >= MAX_LINES}
                onClick={() => setLines((ls) => [...ls, newLine(nextId++)])}
                className="group mt-3 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 text-[13px] font-semibold text-ink transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:border-brand enabled:hover:bg-brand disabled:opacity-50"
              >
                <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                {lines.length >= MAX_LINES ? `Up to ${MAX_LINES} vehicle types` : "Add another vehicle type"}
              </button>
              <div aria-live="polite" className="mt-4 text-[14px] text-ink">
                {!allComplete ? (
                  <p>
                    Acquisition subtotal: <strong>complete every line to see it</strong>
                  </p>
                ) : (
                  <div className="animate-fade-up">
                    <p>
                      Acquisition subtotal: <strong className="text-lg">{gbp(subtotal, 0)}</strong>{" "}
                      <span className="text-[13px] text-slate-500">
                        · {vehicles} {vehicles === 1 ? "vehicle" : "vehicles"}
                        {pricedVehicles > 0 && ` · average ${gbp(subtotal / pricedVehicles, 0)} each`}
                      </span>
                    </p>
                    {unknownLines.length > 0 && (
                      <p className="mt-1 text-[12px] text-slate-600">
                        Not counted — price unknown: {unknownLines.map((l) => `${l.qtyN} × ${l.cls}`).join(", ")}.
                      </p>
                    )}
                    {expiredLines.length > 0 && <p className="mt-1 text-[12px] text-red-700">Includes expired quotes — ask for updated prices before relying on this total.</p>}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="cost-illustration" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Cost illustration" title="Illustrate the finance cost" />
          <Reveal delay={150}>
            <div className={`mt-8 ${box}`}>
              <ChipGroup legend="Which structure do you want to illustrate?" name="fleet-structure" options={structureChoices} value={structure} onChange={(s) => (setStructure(s), setResult(null))} />
              {!structure && <p className="mt-3 text-[12px] text-slate-500">Choose a structure. Only a business loan can be illustrated with a standard formula.</p>}

              {structure && structure !== "Business loan" && (
                <div key={structure} className="mt-4 animate-fade-up rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13px] text-ink">
                  <p className="flex items-start gap-2">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {structureNotes[structure]}
                  </p>
                  <Link href={hrefFor("Fleet Solutions")} className="group mt-3 inline-flex items-center gap-1.5 font-semibold text-blue-700 underline underline-offset-2 transition-colors hover:text-gold">
                    Ask the fleet team for a quote <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              )}

              {structure === "Business loan" && (
                <div className="mt-5 grid animate-fade-up items-start gap-5 lg:grid-cols-[1.2fr_1fr]">
                  <form noValidate onSubmit={calculate}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Field id="bl-amount" label="Amount to finance" prefix="£" value={loan.amount} onChange={setL("amount")} error={errors.amount} />
                        {allComplete && subtotal > 0 && (
                          <button type="button" onClick={() => setL("amount")(String(Math.round(subtotal)))} className="mt-1 text-[12px] font-semibold text-blue-700 underline underline-offset-2 transition-colors hover:text-gold">
                            Use fleet subtotal ({gbp(subtotal, 0)})
                          </button>
                        )}
                      </div>
                      <Field id="bl-deposit" label="Deposit (optional)" prefix="£" value={loan.deposit} onChange={setL("deposit")} error={errors.deposit} />
                      <Field id="bl-balloon" label="Balloon / final payment (optional)" prefix="£" value={loan.balloon} onChange={setL("balloon")} error={errors.balloon} hint="Only if agreed with the provider." />
                      <Field id="bl-apr" label="Example APR" suffix="%" value={loan.apr} onChange={setL("apr")} error={errors.apr} hint="Your own example — not an offered rate." />
                      <Select id="bl-term" label="Term" value={`${term} months`} onChange={(v) => setTerm(parseInt(v))} options={terms.map((t) => `${t} months`)} />
                    </div>
                    <button
                      type="submit"
                      className="btn-shine mt-5 h-11 w-full rounded-full bg-brand text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]"
                    >
                      Show illustrative cost
                    </button>
                  </form>
                  <div aria-live="polite">
                    {!result ? (
                      <Placeholder icon={Gauge}>Enter an amount and an example APR to see a monthly amount, total cost and per-vehicle figure.</Placeholder>
                    ) : (
                      <div key={`${result.monthly}-${result.term}`} className={`animate-fade-up ${card}`}>
                        <p className="flex items-center justify-between text-[12px] font-semibold tracking-wide text-slate-500 uppercase">
                          Illustration <Label kind="assumption" />
                        </p>
                        <p className="mt-1 text-4xl font-extrabold tracking-tight text-ink">
                          {gbp(result.monthly)}
                          <span className="text-base font-semibold text-slate-500"> /month</span>
                        </p>
                        <p className="mt-1 text-[12px] text-slate-500">
                          {result.term} months at {result.apr}% example APR{result.perVehicle !== null && ` · about ${gbp(result.perVehicle)} per vehicle`}
                        </p>
                        <dl className="mt-4 divide-y divide-slate-100 border-y border-slate-100 text-[13px]">
                          {[
                            ["Amount financed", result.financed],
                            ...(result.balloon ? [["Balloon at the end", result.balloon] as [string, number]] : []),
                            ["Total interest", result.interest],
                            ["Total repaid", result.total],
                          ].map(([k, n]) => (
                            <div key={k as string} className="flex justify-between py-2">
                              <dt className="text-slate-600">{k}</dt>
                              <dd className="font-semibold text-ink">{gbp(n as number, 0)}</dd>
                            </div>
                          ))}
                        </dl>
                        <p className="mt-3 text-[11px] leading-relaxed text-slate-500">Fees, insurance, maintenance, tax and end-of-term costs aren&apos;t included. Not a quote or an approval.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
