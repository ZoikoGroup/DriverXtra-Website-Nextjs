"use client";

import { useState } from "react";
import Image from "next/image";
import { DATA_DATE, MIN_RECORDS, changeText, gbp, groups, priceTypeIds, priceTypes, type PriceType } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** Single series — one validated blue (no legend needed; the caption names it). */
const LINE = "#1d4ed8";

/** Choose a vehicle group and a price type → median value by age against the stated starting point. Synthetic data. */
export default function DepreciationExplorer() {
  const [groupId, setGroupId] = useState(groups[0].id);
  const [type, setType] = useState<PriceType>("asking");
  const [hover, setHover] = useState<number | null>(null);

  const g = groups.find((x) => x.id === groupId)!;
  const pt = priceTypes[type];
  const points = g.prices[type];

  // Index 0 is "New" at the list price; 1–5 are the ages.
  const series: (number | null)[] = [g.listPrice, ...points.map((p) => p.median)];
  const labels = ["New", ...points.map((p) => `${p.age} yr`)];

  const W = 560;
  const H = 250;
  const pad = { l: 52, r: 24, t: 16, b: 30 };
  const yMax = Math.ceil((g.listPrice * 1.08) / 5000) * 5000;
  const ticks = [0, 1, 2, 3, 4].map((k) => (yMax / 4) * k);
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (series.length - 1);
  const y = (v: number) => pad.t + (1 - v / yMax) * (H - pad.t - pad.b);
  const step = (W - pad.l - pad.r) / (series.length - 1);

  const path = series.reduce<string>((d, v, i) => {
    if (v === null) return d;
    const prev = series[i - 1];
    return `${d}${i === 0 || prev === null ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)} `;
  }, "");

  const unavailable = points.filter((p) => p.median === null).length;

  return (
    <div className="mt-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
        <div>
          <label htmlFor="dr-group" className="block text-[12px] font-semibold text-ink">
            Vehicle group
          </label>
          <select id="dr-group" value={groupId} onChange={(e) => setGroupId(e.target.value)} className={`${field} mt-1.5`}>
            {groups.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="dr-type" className="block text-[12px] font-semibold text-ink">
            Price type
          </label>
          <select id="dr-type" value={type} onChange={(e) => setType(e.target.value as PriceType)} className={`${field} mt-1.5`}>
            {priceTypeIds.map((id) => (
              <option key={id} value={id}>
                {priceTypes[id].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div key={g.id} className="animate-fade-up mt-3 flex flex-wrap items-start gap-3">
        <div className="group relative h-[72px] w-[100px] shrink-0 overflow-hidden rounded-lg">
          <Image src={g.image} alt={g.imageAlt} fill sizes="100px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
            {g.name} · {g.fuel} · UK · GBP · data as of {DATA_DATE}
            <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example</span>
          </p>
          <p className="mt-1 text-[13px] text-ink">
            <span className="font-bold">Starting point:</span> original list price when new, {gbp(g.listPrice)}.
          </p>
          <p className="mt-1 text-[13px] text-ink">
            <span className="font-bold">Price type:</span> {pt.label} — {pt.text}
          </p>
          {g.note && <p className="mt-1 text-[12px] text-amber-800">{g.note}</p>}
        </div>
      </div>

      <div className="mt-5 grid items-start gap-6 lg:grid-cols-2">
        <figure className="rounded-2xl border border-slate-200 bg-white p-4 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
          <figcaption className="text-[12px] text-slate-600">
            <span className="font-bold text-ink">{pt.label} by age</span> — full figures in the table
          </figcaption>
          <div className="relative mt-2" onMouseLeave={() => setHover(null)}>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${pt.label} by age for ${g.name}. Values are in the table.`}>
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#eef2f7" strokeWidth={1} />
                  <text x={pad.l - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="fill-slate-500" fontSize={11}>
                    £{t / 1000}k
                  </text>
                </g>
              ))}
              <line x1={pad.l} x2={W - pad.r} y1={y(g.listPrice)} y2={y(g.listPrice)} stroke="#64748b" strokeWidth={1} strokeDasharray="4 4" />
              <text x={W - pad.r} y={y(g.listPrice) - 6} textAnchor="end" fontSize={10} className="fill-slate-500">
                List price when new
              </text>
              {labels.map((l, i) => (
                <text key={l} x={x(i)} y={H - 8} textAnchor="middle" className="fill-slate-500" fontSize={11}>
                  {l}
                </text>
              ))}
              {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />}
              <g key={`${g.id}-${type}`} className="animate-fade-up">
                <path d={path} fill="none" stroke={LINE} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                {series.map((v, i) =>
                  v === null ? (
                    <text key={i} x={x(i)} y={H - pad.b - 8} textAnchor="middle" fontSize={10} className="fill-slate-400">
                      n/a
                    </text>
                  ) : (
                    <circle key={i} cx={x(i)} cy={y(v)} r={hover === i ? 5.5 : 4} fill={LINE} stroke="#fff" strokeWidth={2} className="transition-all duration-200" />
                  ),
                )}
              </g>
              {series.map((_, i) => (
                <rect key={`hit-${i}`} x={x(i) - step / 2} y={pad.t} width={step} height={H - pad.t - pad.b} fill="transparent" onMouseEnter={() => setHover(i)} onTouchStart={() => setHover(i)} />
              ))}
            </svg>
            {hover !== null && (
              <div
                className="pointer-events-none absolute top-1 z-10 min-w-[160px] -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] shadow-lg"
                style={{ left: `${Math.min(Math.max((x(hover) / W) * 100, 16), 84)}%` }}
              >
                <p className="font-semibold text-ink">{hover === 0 ? "New (list price)" : `${hover} year${hover > 1 ? "s" : ""}`}</p>
                {series[hover] === null ? (
                  <p className="mt-0.5 text-slate-500">Unavailable — fewer than {MIN_RECORDS} records</p>
                ) : (
                  <>
                    <p className="mt-0.5 flex justify-between gap-3 text-slate-700">
                      {hover === 0 ? "Price" : "Median"} <span className="font-semibold text-ink">{gbp(series[hover]!)}</span>
                    </p>
                    {hover > 0 && <p className="mt-0.5 text-slate-500">{changeText(g.listPrice, series[hover]!)} than list price</p>}
                  </>
                )}
              </div>
            )}
          </div>
        </figure>

        <div>
          <h3 className="text-[12px] font-bold text-ink">
            {pt.label} — {g.name}
          </h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-slate-200 align-bottom text-slate-500">
                  {["Age", "Median", "Change from list price", "Change from previous year", "Records"].map((h) => (
                    <th key={h} scope="col" className="px-3 py-2.5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {points.map((p, i) => {
                  const prev = i === 0 ? g.listPrice : points[i - 1].median;
                  const active = hover === i + 1;
                  return (
                    <tr
                      key={p.age}
                      onMouseEnter={() => setHover(i + 1)}
                      onMouseLeave={() => setHover(null)}
                      className={`border-b border-slate-200 transition-colors ${active ? "bg-slate-100" : "hover:bg-slate-50"}`}
                    >
                      <th scope="row" className="px-3 py-2.5 font-normal text-slate-600">
                        {p.age} year{p.age > 1 ? "s" : ""}
                      </th>
                      {p.median === null ? (
                        <td colSpan={3} className="px-3 py-2.5 text-slate-400">
                          Unavailable — fewer than {MIN_RECORDS} records
                        </td>
                      ) : (
                        <>
                          <td className="px-3 py-2.5 font-semibold text-ink">{gbp(p.median)}</td>
                          <td className="px-3 py-2.5 text-ink">{changeText(g.listPrice, p.median)}</td>
                          <td className="px-3 py-2.5 text-ink">{prev === null ? "—" : changeText(prev, p.median)}</td>
                        </>
                      )}
                      <td className="px-3 py-2.5 text-ink">{p.records.toLocaleString("en-GB")}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {unavailable > 0 && (
            <p className="mt-2 text-[12px] text-slate-500">Unavailable isn&apos;t zero — there weren&apos;t enough records to give a reliable median.</p>
          )}
        </div>
      </div>

      <p className="mt-4 text-[12px] text-slate-500">Medians for this exact group only — a different engine, trim, mileage or condition changes values. Not a forecast.</p>
    </div>
  );
}
