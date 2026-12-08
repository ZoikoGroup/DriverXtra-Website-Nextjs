"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Download, EyeOff, Info, Search, X } from "lucide-react";
import { hrefFor } from "@/lib/navigation";
import { methods, reports, reportSource, type Report } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const darkBtn =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-navy px-5 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.6)]";
const ghostBtn =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink";

const countries = ["United Kingdom", "United States"] as const;
const levels = ["Region", "District", "State"] as const;

function downloadCsv(r: Report) {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = [
    ["report", "figure", "value", "note", "source", "period", "data_date", "method"],
    ...(r.figures ?? []).map((f) => [r.name, f.label, f.value ?? "withheld", f.note ?? "", reportSource, r.period, r.dataDate, r.method]),
    ...(r.priceBands ?? []).map((b) => [r.name, `Listings ${b.band}`, b.share === null ? "withheld" : `${b.share}%`, "Share of listings", reportSource, r.period, r.dataDate, r.method]),
  ];
  const url = URL.createObjectURL(new Blob([rows.map((row) => row.map(esc).join(",")).join("\n")], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `driverxtra-${r.id}-${r.period.replace(/\s+/g, "-").toLowerCase()}-example.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/** Find, open and compare example regional reports. Figures are synthetic. */
export default function ReportFinder() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState<(typeof countries)[number] | "all">("all");
  const [level, setLevel] = useState<(typeof levels)[number] | "all">("all");
  const [compare, setCompare] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reports
      .filter((r) => country === "all" || r.country === country)
      .filter((r) => level === "all" || r.level === level)
      .filter((r) => !q || r.name.toLowerCase().includes(q) || r.country.toLowerCase().includes(q));
  }, [query, country, level]);

  const open = reports.find((r) => r.id === openId && r.available);
  const pair = picked.map((id) => reports.find((r) => r.id === id)!).filter(Boolean);

  const openReport = (id: string) => {
    setOpenId(id);
    requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const togglePick = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 2 ? [...p, id] : [p[1], id]));

  return (
    <div className="mt-8">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="rr-region" className="block text-[12px] font-semibold text-ink">
            Region
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input id="rr-region" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. Yorkshire, London" className={`${field} pr-9 pl-9`} />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute top-1/2 right-2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-ink">
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="rr-country" className="block text-[12px] font-semibold text-ink">
            Country
          </label>
          <select id="rr-country" value={country} onChange={(e) => setCountry(e.target.value as typeof country)} className={`${field} mt-1.5`}>
            <option value="all">All</option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="rr-level" className="block text-[12px] font-semibold text-ink">
            Level
          </label>
          <select id="rr-level" value={level} onChange={(e) => setLevel(e.target.value as typeof level)} className={`${field} mt-1.5`}>
            <option value="all">All</option>
            {levels.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      <label className="mt-4 flex w-fit cursor-pointer items-center gap-2.5 text-[13px] font-semibold text-ink">
        <input
          type="checkbox"
          checked={compare}
          onChange={(e) => {
            setCompare(e.target.checked);
            setPicked([]);
          }}
          className="h-4 w-4 accent-[#e8ac00]"
        />
        Compare two regions
      </label>

      <p aria-live="polite" className="mt-3 text-[13px] text-slate-600">
        {visible.length} {visible.length === 1 ? "report" : "reports"}
        {compare && ` · ${picked.length} of 2 selected to compare`}
      </p>

      {visible.length === 0 ? (
        <div className="mt-3 animate-fade-up rounded-2xl border border-dashed border-slate-300 p-6 text-center text-[13px] text-slate-600">No report matches. Try another region or clear the filters.</div>
      ) : (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((r, i) => {
            const isPicked = picked.includes(r.id);
            return (
              <article
                key={r.id}
                className={`group flex animate-fade-up flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.35)] ${
                  isPicked || openId === r.id ? "border-brand ring-2 ring-brand/30" : "border-slate-200"
                }`}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="relative aspect-[8/5] overflow-hidden">
                  <Image src={r.image} alt={r.imageAlt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className={`object-cover transition-transform duration-700 group-hover:scale-110 ${r.available ? "" : "grayscale-[40%]"}`} />
                  <span className="absolute top-2 left-2 rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example</span>
                </div>
                <div className="flex flex-1 flex-col p-3.5">
                  <h3 className="text-[14px] font-bold text-ink">{r.name}</h3>
                  <p className="mt-0.5 text-[12px] text-slate-500">
                    {r.country} · {r.level} · {r.period}
                  </p>
                  <p className={`mt-2 inline-flex items-center gap-1.5 text-[14px] ${r.available ? "text-emerald-700" : "text-slate-500"}`}>
                    <span className={`h-2 w-2 rounded-full ${r.available ? "bg-emerald-600" : "border border-slate-400"}`} /> {r.available ? "Published (example)" : "Not available"}
                  </p>
                  <p className="mt-2 text-[11px] text-slate-500">
                    Data as of {r.dataDate} · measures {r.method}
                  </p>
                  <div className="mt-auto pt-3">
                    {!r.available ? (
                      <p className="text-[11px] text-slate-500">{methods[r.method]}</p>
                    ) : compare ? (
                      <button type="button" aria-pressed={isPicked} onClick={() => togglePick(r.id)} className={isPicked ? darkBtn : ghostBtn}>
                        {isPicked ? (
                          <>
                            <Check className="h-3.5 w-3.5 animate-pop text-brand" /> Selected
                          </>
                        ) : (
                          "Select to compare"
                        )}
                      </button>
                    ) : (
                      <button type="button" onClick={() => openReport(r.id)} className={darkBtn}>
                        Open report
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div ref={detailRef} className="scroll-mt-28" aria-live="polite">
        {compare && pair.length === 2 && <Comparison a={pair[0]} b={pair[1]} />}
        {compare && pair.length < 2 && <p className="mt-4 text-[12px] text-slate-500">Select two published reports to compare them side by side.</p>}
        {!compare && open && <ReportDetail report={open} onClose={() => setOpenId(null)} />}
      </div>
    </div>
  );
}

function FigureValue({ value, unit }: { value: string | null; unit?: string }) {
  if (value === null)
    return (
      <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-slate-400">
        <EyeOff className="h-4 w-4" /> Withheld
      </span>
    );
  return (
    <span className="text-2xl font-extrabold text-ink">
      {value}
      {unit && <span className="ml-1 text-[13px] font-semibold text-slate-500">{unit}</span>}
    </span>
  );
}

function ReportDetail({ report: r, onClose }: { report: Report; onClose: () => void }) {
  return (
    <section key={r.id} aria-labelledby="rr-detail" className="mt-6 animate-fade-up rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-t-2xl bg-navy px-5 py-4 text-white">
        <div>
          <p className="text-[11px] font-bold tracking-wide text-brand uppercase">Example report · synthetic figures</p>
          <h3 id="rr-detail" className="text-[18px] font-bold">
            {r.name} · {r.period}
          </h3>
          <p className="text-[12px] text-slate-300">
            Source: {reportSource} · data as of {r.dataDate} · method {r.method} · sample {r.sample}
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close report" className="grid h-9 w-9 place-items-center rounded-full border border-white/30 transition-colors hover:border-white">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
        {r.figures?.map((f, i) => (
          <div key={f.label} className="animate-fade-up rounded-xl border border-slate-200 p-4 transition-shadow hover:shadow-md" style={{ animationDelay: `${i * 70}ms` }}>
            <p className="text-[12px] font-semibold text-slate-500">{f.label}</p>
            <p className="mt-1">
              <FigureValue value={f.value} unit={f.unit} />
            </p>
            {f.note && <p className="mt-1 text-[11px] text-slate-500">{f.note}</p>}
          </div>
        ))}
      </div>

      <div className="px-5 pb-5">
        <h4 className="text-[13px] font-bold text-ink">Listings by asking price</h4>
        <ul className="mt-3 space-y-2">
          {r.priceBands?.map((b, i) => (
            <li key={b.band} className="grid grid-cols-[90px_1fr_70px] items-center gap-3 text-[12px]">
              <span className="text-slate-600">{b.band}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                {b.share !== null && <span className="block h-full origin-left animate-[growX_.8s_ease-out_both] rounded-full bg-brand" style={{ width: `${b.share * 2}%`, animationDelay: `${i * 80}ms` }} />}
              </span>
              <span className={`text-right font-semibold ${b.share === null ? "text-slate-400" : "text-ink"}`}>{b.share === null ? "Withheld" : `${b.share}%`}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex gap-1.5 text-[11px] text-slate-500">
          <Info className="h-3.5 w-3.5 shrink-0" /> {methods[r.method]}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => downloadCsv(r)} className={darkBtn}>
            <Download className="h-4 w-4" /> Download CSV
          </button>
          <Link href={hrefFor("Contact DriverXtra")} className="text-[12px] font-semibold text-slate-600 underline underline-offset-2 transition-colors hover:text-gold">
            Report a mistake
          </Link>
        </div>
      </div>
      <style>{`@keyframes growX { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  );
}

function Comparison({ a, b }: { a: Report; b: Report }) {
  const comparable = a.method === b.method && a.period === b.period;
  return (
    <section aria-labelledby="rr-compare" className="mt-6 animate-fade-up rounded-2xl border border-slate-200 bg-white p-5">
      <h3 id="rr-compare" className="text-[16px] font-bold text-ink">
        {a.name} vs {b.name}
      </h3>
      <p className="mt-1 text-[12px] text-slate-500">
        Same period ({a.period}) and method ({a.method}) · source: {reportSource}
      </p>
      {!comparable ? (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-[13px] text-amber-900">These reports use different periods or methods, so they can&apos;t be compared fairly.</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  Figure
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {a.name}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {b.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {a.figures?.map((f, i) => {
                const other = b.figures?.[i];
                return (
                  <tr key={f.label} className="border-b border-slate-200 transition-colors hover:bg-slate-50">
                    <th scope="row" className="px-3 py-2.5 font-semibold text-slate-600">
                      {f.label}
                    </th>
                    {[f, other].map((x, k) => (
                      <td key={k} className={`px-3 py-2.5 font-semibold ${x?.value === null ? "text-slate-400" : "text-ink"}`}>
                        {x?.value === null ? "Withheld" : `${x?.value}${x?.unit ? ` ${x.unit}` : ""}`}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-[11px] text-slate-500">A comparison describes the period only — it doesn&apos;t say which region is better.</p>
    </section>
  );
}
