"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { useMarket } from "@/components/insurance-market/MarketContext";
import { addOns, periods, quoteStatuses, type AddOnId, type Period, type QuoteStatus } from "./data";

type Row = { status: QuoteStatus; cost: string; period: Period };

const field =
  "h-9 w-full rounded-lg border border-slate-300 bg-white text-[13px] text-ink transition-colors hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none";

function Select<T extends string>({ value, options, onChange, label }: { value: T; options: readonly T[]; onChange: (v: T) => void; label: string }) {
  return (
    <span className="relative block">
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value as T)} className={`${field} cursor-pointer appearance-none pr-8 pl-3`}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
    </span>
  );
}

export default function CompareAddOns() {
  const { symbol } = useMarket();
  const [rows, setRows] = useState<Record<AddOnId, Row>>(
    () => Object.fromEntries(addOns.map((a) => [a.id, { status: "Not recorded", cost: "", period: "year" }])) as Record<AddOnId, Row>,
  );

  const update = (id: AddOnId, patch: Partial<Row>) => setRows((r) => ({ ...r, [id]: { ...r[id], ...patch } }));

  const recorded = addOns.filter((a) => rows[a.id].status !== "Not recorded");
  const byStatus = (s: QuoteStatus) => recorded.filter((a) => rows[a.id].status === s).map((a) => a.name);

  let yearly = 0;
  let oneOff = 0;
  for (const a of recorded) {
    const cost = parseFloat(rows[a.id].cost);
    if (!(cost > 0)) continue;
    const { period } = rows[a.id];
    if (period === "one-off") oneOff += cost;
    else yearly += period === "month" ? cost * 12 : cost;
  }
  const money = (n: number) => `${symbol}${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

  const summary = [
    { label: "Included", items: byStatus("Included") },
    { label: "Optional extra", items: byStatus("Optional extra") },
    { label: "Not offered", items: byStatus("Not offered") },
    { label: "Not sure — ask the provider", items: byStatus("Not sure") },
  ].filter((s) => s.items.length);

  return (
    <Reveal delay={150}>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="hidden grid-cols-[1.2fr_1fr_1fr_1fr] gap-4 border-b border-slate-200 pb-3 text-[12px] font-semibold text-slate-500 md:grid">
          <span>Add-on</span>
          <span>What the quote says</span>
          <span>Extra cost (if optional)</span>
          <span>Per</span>
        </div>
        <ul className="divide-y divide-slate-100">
          {addOns.map((a) => {
            const row = rows[a.id];
            return (
              <li key={a.id} className="grid gap-3 py-4 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:items-center md:gap-4">
                <span className="text-[13px] font-semibold text-ink">{a.name}</span>
                <Select label={`${a.name}: what the quote says`} value={row.status} options={quoteStatuses} onChange={(status) => update(a.id, { status })} />
                <span className="relative block">
                  <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[13px] text-slate-500">{symbol}</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    aria-label={`${a.name}: extra cost`}
                    value={row.cost}
                    onChange={(e) => update(a.id, { cost: e.target.value })}
                    className={`${field} pr-3 pl-7`}
                  />
                </span>
                <Select label={`${a.name}: cost period`} value={row.period} options={periods} onChange={(period) => update(a.id, { period })} />
              </li>
            );
          })}
        </ul>

        <div className="mt-2 border-t border-slate-200 pt-4" aria-live="polite">
          {recorded.length === 0 ? (
            <p className="text-[12px] text-slate-500">Record what a quote says to build a summary.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
              <dl className="grid gap-2 text-[13px]">
                {summary.map((s) => (
                  <div key={s.label} className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-ink">{s.label}:</dt>
                    <dd className="text-slate-600">{s.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
              <div className="rounded-xl bg-slate-50 p-4 text-[13px]">
                <p className="text-slate-500">Extras you recorded</p>
                <p className="mt-1 text-lg font-extrabold text-ink">{money(yearly)} / year</p>
                {oneOff > 0 && <p className="text-slate-600">+ {money(oneOff)} one-off</p>}
                <p className="mt-2 text-[11px] text-slate-500">Monthly costs × 12. Your own figures — not a quote.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}
