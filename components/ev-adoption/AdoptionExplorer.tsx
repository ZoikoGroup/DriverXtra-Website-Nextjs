"use client";

import { useState } from "react";
import { AlertTriangle, Download } from "lucide-react";
import { COLORS, PERIOD, isShare, marketIds, markets, measureIds, measureLabel, measureNote, months, pct, type Market, type MarketId, type MeasureId } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

const num = (v: number) => v.toLocaleString("en-GB");

function niceMax(max: number) {
  if (max <= 0) return 10;
  const pow = 10 ** Math.floor(Math.log10(max));
  const step = [1, 2, 2.5, 5, 10].find((m) => m * pow * 4 >= max)! * pow;
  return step * 4;
}

/** Rectangle with only the top corners rounded, so the bar stays anchored to the baseline. */
function topRounded(x: number, y: number, w: number, h: number, r = 4) {
  const rr = Math.min(r, h, w / 2);
  return `M${x},${y + h} L${x},${y + rr} Q${x},${y} ${x + rr},${y} L${x + w - rr},${y} Q${x + w},${y} ${x + w},${y + rr} L${x + w},${y + h} Z`;
}

type Segment = { key: "bev" | "phev"; value: number };

function segmentsFor(m: Market, measure: MeasureId, i: number): Segment[] {
  const r = m.rows[i];
  switch (measure) {
    case "plugin":
      return [
        { key: "bev", value: pct(r.bev, r.all) },
        { key: "phev", value: pct(r.phev, r.all) },
      ];
    case "bev":
      return [{ key: "bev", value: pct(r.bev, r.all) }];
    case "bevCount":
      return [{ key: "bev", value: r.bev }];
    case "phevCount":
      return [{ key: "phev", value: r.phev }];
  }
}

function columnsFor(measure: MeasureId): { head: string; cell: (m: Market, i: number) => string; strong?: boolean }[] {
  const r = (m: Market, i: number) => m.rows[i];
  const share = { head: "Share", strong: true, cell: (m: Market, i: number) => `${(measure === "plugin" ? pct(r(m, i).bev + r(m, i).phev, r(m, i).all) : pct(r(m, i).bev, r(m, i).all)).toFixed(1)}%` };
  const bev = { head: "BEV", cell: (m: Market, i: number) => num(r(m, i).bev) };
  const phev = { head: "PHEV", cell: (m: Market, i: number) => num(r(m, i).phev) };
  const all = { head: "All new", cell: (m: Market, i: number) => num(r(m, i).all) };
  if (measure === "plugin") return [bev, phev, all, share];
  if (measure === "bev") return [bev, all, share];
  if (measure === "bevCount") return [bev];
  return [phev];
}

function MarketPanel({ market, measure, compared }: { market: Market; measure: MeasureId; compared?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const label = measureLabel(measure, market);
  const share = isShare(measure);
  const stacked = measure === "plugin";
  const cols = columnsFor(measure);

  const W = 520;
  const H = 240;
  const pad = { l: 44, r: 8, t: 12, b: 30 };
  const totals = months.map((_, i) => segmentsFor(market, measure, i).reduce((s, g) => s + g.value, 0));
  const yMax = share ? Math.max(10, Math.ceil(Math.max(...totals) / 10) * 10) : niceMax(Math.max(...totals));
  const slot = (W - pad.l - pad.r) / months.length;
  const barW = Math.min(44, slot * 0.55);
  const y = (v: number) => pad.t + (1 - v / yMax) * (H - pad.t - pad.b);
  const base = y(0);
  const ticks = [0, 1, 2, 3, 4].map((k) => (yMax / 4) * k);
  const tickLabel = (t: number) => (share ? `${Math.round(t)}%` : t >= 1000 ? `${(t / 1000).toLocaleString("en-GB")}k` : String(t));
  const fmtSeg = (v: number) => (share ? `${v.toFixed(1)}%` : num(v));

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <figure className="rounded-2xl border border-slate-200 bg-white p-4 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
        <figcaption className="text-[13px] text-slate-600">
          <span className="font-bold text-ink">{label}</span> — {measureNote[measure]}
          {compared && <span className="font-semibold text-ink"> · {market.name}</span>}
        </figcaption>
        {stacked && (
          <ul className="mt-1.5 flex flex-wrap gap-4 text-[12px] text-slate-600" aria-label="Legend">
            <li className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLORS.bev }} /> Dark: BEV
            </li>
            <li className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLORS.phev }} /> Light: PHEV
            </li>
          </ul>
        )}
        <div className="relative mt-2" onMouseLeave={() => setHover(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${label}, ${market.name}, ${PERIOD}. Values are in the table.`}>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke={t === 0 ? "#cbd5e1" : "#eef2f7"} strokeWidth={1} />
                <text x={pad.l - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="fill-slate-500" fontSize={11}>
                  {tickLabel(t)}
                </text>
              </g>
            ))}
            <g key={`${market.id}-${measure}`} className="animate-fade-up">
              {months.map((m, i) => {
                const cx = pad.l + slot * i + slot / 2;
                const x0 = cx - barW / 2;
                let top = base;
                const segs = segmentsFor(market, measure, i);
                return (
                  <g key={m.short} opacity={hover === null || hover === i ? 1 : 0.45} className="transition-opacity duration-200">
                    {segs.map((s, k) => {
                      const h = base - y(s.value);
                      const gap = k > 0 ? 2 : 0;
                      const yTop = top - h;
                      const isTop = k === segs.length - 1;
                      const d = isTop ? topRounded(x0, yTop, barW, Math.max(0, h - gap)) : `M${x0},${top} L${x0},${yTop} L${x0 + barW},${yTop} L${x0 + barW},${top} Z`;
                      top = yTop;
                      return <path key={s.key} d={d} fill={COLORS[s.key]} />;
                    })}
                    <text x={cx} y={H - 8} textAnchor="middle" className="fill-slate-500" fontSize={11}>
                      {m.short}
                    </text>
                  </g>
                );
              })}
            </g>
            {months.map((m, i) => (
              <rect
                key={`hit-${m.short}`}
                x={pad.l + slot * i}
                y={pad.t}
                width={slot}
                height={H - pad.t - pad.b}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onTouchStart={() => setHover(i)}
              />
            ))}
          </svg>
          {hover !== null && (
            <div
              className="pointer-events-none absolute top-1 z-10 min-w-[150px] -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] shadow-lg"
              style={{ left: `${Math.min(Math.max(((pad.l + slot * hover + slot / 2) / W) * 100, 16), 84)}%` }}
            >
              <p className="font-semibold text-ink">{months[hover].label}</p>
              {segmentsFor(market, measure, hover).map((s) => (
                <p key={s.key} className="mt-0.5 flex items-center justify-between gap-3 text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm" style={{ background: COLORS[s.key] }} /> {s.key.toUpperCase()}
                  </span>
                  <span className="font-semibold text-ink">{fmtSeg(s.value)}</span>
                </p>
              ))}
              {stacked && (
                <p className="mt-1 flex justify-between gap-3 border-t border-slate-100 pt-1 text-slate-700">
                  Plug-in <span className="font-semibold text-ink">{fmtSeg(pct(market.rows[hover].bev + market.rows[hover].phev, market.rows[hover].all))}</span>
                </p>
              )}
            </div>
          )}
        </div>
      </figure>

      <div>
        <h3 className="sr-only">
          {label} — {market.name}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[360px] text-left text-[13px]">
            <caption className="sr-only">
              {label}, {market.name}, {PERIOD}
            </caption>
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  Month
                </th>
                {cols.map((c) => (
                  <th key={c.head} scope="col" className="px-3 py-2.5 font-semibold">
                    {c.head}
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
                  <th scope="row" className="px-3 py-2.5 font-normal text-slate-600">
                    {m.label}
                  </th>
                  {cols.map((c) => (
                    <td key={c.head} className={`px-3 py-2.5 text-ink ${c.strong ? "font-bold" : ""}`}>
                      {c.cell(market, i)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/** Choose a market and measure → stacked bar chart and its table. Synthetic example data. */
export default function AdoptionExplorer() {
  const [marketId, setMarketId] = useState<MarketId>("uk");
  const [measure, setMeasure] = useState<MeasureId>("plugin");
  const [compare, setCompare] = useState(false);
  const market = markets[marketId];
  const other = markets[marketIds.find((id) => id !== marketId)!];

  const downloadCsv = () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const header = ["market", "basis", "month", "bev", "phev", "all_new", "bev_share_pct", "plugin_share_pct", "source", "data_date", "note"];
    const rows = [market, ...(compare ? [other] : [])].flatMap((m) =>
      m.rows.map((r, i) => [
        m.name,
        m.scope,
        months[i].label,
        String(r.bev),
        String(r.phev),
        String(r.all),
        pct(r.bev, r.all).toFixed(1),
        pct(r.bev + r.phev, r.all).toFixed(1),
        m.source,
        m.dataDate,
        "synthetic example",
      ]),
    );
    const url = URL.createObjectURL(new Blob([[header, ...rows].map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `driverxtra-ev-adoption-example-${compare ? "uk-us" : market.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="ev-market" className="block text-[12px] font-semibold text-ink">
            Market
          </label>
          <select id="ev-market" value={marketId} onChange={(e) => setMarketId(e.target.value as MarketId)} className={`${field} mt-1.5`}>
            {marketIds.map((id) => (
              <option key={id} value={id}>
                {markets[id].name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ev-measure" className="block text-[12px] font-semibold text-ink">
            Measure
          </label>
          <select id="ev-measure" value={measure} onChange={(e) => setMeasure(e.target.value as MeasureId)} className={`${field} mt-1.5`}>
            {measureIds.map((id) => (
              <option key={id} value={id}>
                {measureLabel(id, market)}
              </option>
            ))}
          </select>
        </div>
        <fieldset>
          <legend className="block text-[12px] font-semibold text-ink">Compare</legend>
          <label className="group mt-1.5 inline-flex h-11 cursor-pointer items-center gap-2 text-[13px] text-slate-600">
            <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} className="h-4 w-4 accent-[#1d4ed8]" />
            <span className="transition-colors group-hover:text-ink">Show the other market</span>
          </label>
        </fieldset>
      </div>

      <p className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
        {market.name} · {market.scope} · {PERIOD} · source: {market.source} · data as of {market.dataDate}
        <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example</span>
      </p>

      <div className="mt-4">
        <MarketPanel market={market} measure={measure} />
      </div>

      {compare && (
        <div className="animate-fade-up mt-8 border-t border-slate-200 pt-6">
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>
              <span className="font-semibold">Side by side, not one series.</span> {market.name} counts {market.basis}; {other.name} counts {other.basis} (
              {other.scope.toLowerCase()}). Sources, vehicle types and timing differ.
            </p>
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            {other.name} · {other.scope} · {PERIOD} · source: {other.source} · data as of {other.dataDate}
          </p>
          <div className="mt-3">
            <MarketPanel market={other} measure={measure} compared />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={downloadCsv}
        className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-300 px-4 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
      >
        <Download className="h-4 w-4" /> Download CSV
      </button>
    </div>
  );
}
