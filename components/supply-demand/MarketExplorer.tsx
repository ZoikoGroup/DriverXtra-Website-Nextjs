"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { DATA_DATE, MIN_CHANGES, PERIOD, markets, measures, months, seriesFor, vehicles, type MeasureId } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** Validated pair (light surface): blue then amber, fixed order — the primary market is always blue. */
const SERIES_COLORS = ["#2563eb", "#d97706"];

const fmt = (v: number | null) => (v === null ? "Not calculated" : v.toLocaleString("en-GB"));

const kindBadge = {
  observed: { dot: "bg-emerald-600", text: "Observed" },
  indicator: { dot: "bg-amber-500", text: "Indicator — not sales" },
  derived: { dot: "border border-slate-400 bg-white", text: "Derived" },
} as const;

function niceMax(max: number) {
  if (max <= 0) return 10;
  const pow = 10 ** Math.floor(Math.log10(max));
  const step = [1, 2, 2.5, 5, 10].find((m) => (m * pow) * 4 >= max)! * pow;
  return step * 4;
}

/** Choose a market and vehicles → four headline figures, a chart and its table. Synthetic example data. */
export default function MarketExplorer() {
  const [market, setMarket] = useState(markets[0]);
  const [vehicle, setVehicle] = useState(vehicles[0]);
  const [other, setOther] = useState("");
  const [measure, setMeasure] = useState<MeasureId>("listings");
  const [hover, setHover] = useState<number | null>(null);

  const main = useMemo(() => seriesFor(market, vehicle), [market, vehicle]);
  const second = useMemo(() => (other ? seriesFor(other, vehicle) : null), [other, vehicle]);
  const last = months.length - 1;

  const lines = [{ name: market, values: main[measure], color: SERIES_COLORS[0] }, ...(second && other ? [{ name: other, values: second[measure], color: SERIES_COLORS[1] }] : [])];
  const comparing = lines.length === 2;

  // Geometry
  const W = 560;
  const H = 240;
  const pad = { l: 52, r: comparing ? 128 : 28, t: 14, b: 30 };
  const allValues = lines.flatMap((l) => l.values.filter((v): v is number => v !== null));
  const yMax = niceMax(Math.max(...allValues, 0));
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (months.length - 1);
  const y = (v: number) => pad.t + (1 - v / yMax) * (H - pad.t - pad.b);
  const ticks = [0, 1, 2, 3, 4].map((k) => (yMax / 4) * k);

  const pathFor = (values: (number | null)[]) =>
    values.reduce((d, v, i) => {
      if (v === null) return d;
      const prev = values[i - 1];
      return `${d}${i === 0 || prev === null || prev === undefined ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)} `;
    }, "");

  const downloadCsv = () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const header = ["market", "vehicles", "month", ...Object.values(measures).map((m) => m.label), "period", "data_date", "note"];
    const rows = [market, ...(other ? [other] : [])].flatMap((m) => {
      const s = seriesFor(m, vehicle);
      return months.map((mo, i) => [m, vehicle, mo.label, ...(Object.keys(measures) as MeasureId[]).map((k) => (s[k][i] === null ? "not calculated" : String(s[k][i]))), PERIOD, DATA_DATE, "synthetic example"]);
    });
    const url = URL.createObjectURL(new Blob([[header, ...rows].map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `driverxtra-supply-demand-example-${market.split(" ")[0].toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tiles: { id: MeasureId; value: number | null }[] = (["listings", "changes", "enquiries", "supplyDays"] as MeasureId[]).map((id) => ({ id, value: main[id][last] }));

  return (
    <div className="mt-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="sd-market" className="block text-[12px] font-semibold text-ink">
            Market
          </label>
          <select
            id="sd-market"
            value={market}
            onChange={(e) => {
              setMarket(e.target.value);
              if (e.target.value === other) setOther("");
            }}
            className={`${field} mt-1.5`}
          >
            {markets.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sd-vehicles" className="block text-[12px] font-semibold text-ink">
            Vehicles
          </label>
          <select id="sd-vehicles" value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={`${field} mt-1.5`}>
            {vehicles.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sd-compare" className="block text-[12px] font-semibold text-ink">
            Compare with (optional)
          </label>
          <select id="sd-compare" value={other} onChange={(e) => setOther(e.target.value)} className={`${field} mt-1.5`}>
            <option value="">No comparison</option>
            {markets
              .filter((m) => m !== market)
              .map((m) => (
                <option key={m}>{m}</option>
              ))}
          </select>
        </div>
      </div>

      <p className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
        {market} · {vehicle} · {PERIOD} · data as of {DATA_DATE}
        <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example</span>
      </p>

      <div key={`${market}-${vehicle}`} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t, i) => {
          const m = measures[t.id];
          const badge = kindBadge[m.kind];
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={measure === t.id}
              onClick={() => setMeasure(t.id)}
              className={`animate-fade-up rounded-2xl border bg-white p-4 text-left transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] ${
                measure === t.id ? "border-brand ring-2 ring-brand/30" : "border-slate-200 hover:border-brand/60"
              }`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="block text-[12px] font-semibold text-slate-500">{m.label}</span>
              <span className={`mt-1 block font-extrabold ${t.value === null ? "text-[15px] text-slate-400" : "text-2xl text-ink"}`}>{fmt(t.value)}</span>
              <span className="mt-1.5 block text-[11px] text-slate-500">
                {m.kind !== "derived" && (
                  <span className="mr-1 inline-flex items-center gap-1 font-semibold text-ink">
                    <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                    {badge.text}
                  </span>
                )}
                {t.id === "supplyDays" && t.value === null ? `Changes of keeper under ${MIN_CHANGES} — too few to calculate` : t.id === "supplyDays" ? "At September's rate of changes of keeper" : `· ${m.caption}`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 max-w-xs">
        <label htmlFor="sd-chart" className="block text-[12px] font-semibold text-ink">
          Chart
        </label>
        <select id="sd-chart" value={measure} onChange={(e) => setMeasure(e.target.value as MeasureId)} className={`${field} mt-1.5`}>
          {(Object.keys(measures) as MeasureId[]).map((id) => (
            <option key={id} value={id}>
              {measures[id].label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-3 grid items-start gap-6 lg:grid-cols-2">
        <figure className="rounded-2xl border border-slate-200 bg-white p-4">
          <figcaption className="text-[13px] font-bold text-ink">{measures[measure].label}</figcaption>
          {comparing && (
            <ul className="mt-2 flex flex-wrap gap-4 text-[12px] text-ink" aria-label="Legend">
              {lines.map((l) => (
                <li key={l.name} className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 rounded-full" style={{ background: l.color }} /> {l.name}
                </li>
              ))}
            </ul>
          )}
          <div className="relative mt-2" onMouseLeave={() => setHover(null)}>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${measures[measure].label}, ${PERIOD}. Values are in the table.`}>
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#e2e8f0" strokeWidth={1} />
                  <text x={pad.l - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="fill-slate-500" fontSize={11}>
                    {t >= 1000 ? `${(t / 1000).toLocaleString("en-GB")}k` : t}
                  </text>
                </g>
              ))}
              {months.map((m, i) => (
                <text key={m.short} x={x(i)} y={H - 8} textAnchor="middle" className="fill-slate-500" fontSize={11}>
                  {m.short}
                </text>
              ))}
              {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />}
              {lines.map((l) => (
                <g key={`${l.name}-${measure}-${vehicle}`}>
                  <path d={pathFor(l.values)} fill="none" stroke={l.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" className="animate-fade-up" />
                  {l.values.map((v, i) =>
                    v === null ? null : <circle key={i} cx={x(i)} cy={y(v)} r={hover === i ? 5.5 : 4} fill={l.color} stroke="#fff" strokeWidth={2} className="transition-all duration-200" />,
                  )}
                  {comparing &&
                    (() => {
                      const lastIdx = l.values.map((v, i) => (v === null ? -1 : i)).reduce((a, b) => Math.max(a, b), -1);
                      return lastIdx < 0 ? null : (
                        <text x={x(lastIdx) + 10} y={y(l.values[lastIdx] as number)} dominantBaseline="middle" fontSize={11} className="fill-slate-700">
                          {l.name.length > 16 ? `${l.name.slice(0, 15)}…` : l.name}
                        </text>
                      );
                    })()}
                </g>
              ))}
              {months.map((m, i) => (
                <rect
                  key={`hit-${m.short}`}
                  x={x(i) - (W - pad.l - pad.r) / (months.length - 1) / 2}
                  y={pad.t}
                  width={(W - pad.l - pad.r) / (months.length - 1)}
                  height={H - pad.t - pad.b}
                  fill="transparent"
                  onMouseEnter={() => setHover(i)}
                  onTouchStart={() => setHover(i)}
                />
              ))}
            </svg>
            {hover !== null && (
              <div
                className="pointer-events-none absolute top-2 z-10 min-w-[150px] -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] shadow-lg"
                style={{ left: `${Math.min(Math.max((x(hover) / W) * 100, 18), 82)}%` }}
              >
                <p className="font-semibold text-ink">{months[hover].label}</p>
                {lines.map((l) => (
                  <p key={l.name} className="mt-0.5 flex items-center justify-between gap-3 text-slate-700">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: l.color }} /> {l.name}
                    </span>
                    <span className="font-semibold text-ink">{fmt(l.values[hover])}</span>
                  </p>
                ))}
              </div>
            )}
          </div>
        </figure>

        <div>
          <h3 className="text-[13px] font-bold text-ink">{measures[measure].label}</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th scope="col" className="px-3 py-2.5 font-semibold">
                    Month
                  </th>
                  {lines.map((l) => (
                    <th key={l.name} scope="col" className="px-3 py-2.5 font-semibold">
                      {l.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {months.map((m, i) => (
                  <tr
                    key={m.short}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    className={`border-b border-slate-200 transition-colors ${hover === i ? "bg-slate-100" : "hover:bg-slate-50"}`}
                  >
                    <th scope="row" className="px-3 py-2.5 font-semibold text-slate-600">
                      {m.label}
                    </th>
                    {lines.map((l) => (
                      <td key={l.name} className={`px-3 py-2.5 ${l.values[i] === null ? "text-slate-400" : "text-ink"}`}>
                        {fmt(l.values[i])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            onClick={downloadCsv}
            className="mt-3 inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-300 px-4 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
          >
            <Download className="h-4 w-4" /> Download CSV
          </button>
        </div>
      </div>
    </div>
  );
}
