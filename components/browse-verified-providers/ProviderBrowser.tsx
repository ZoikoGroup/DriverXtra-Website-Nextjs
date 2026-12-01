"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import { Check, ChevronDown, CircleDashed, Clock, Store, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import StatusDot from "@/components/ui/StatusDot";
import {
  checkNames,
  exampleProviders,
  services,
  sortOptions,
  verificationStatuses,
  type CheckResult,
  type ExampleProvider,
  type Service,
  type SortOption,
} from "./data";

const MAX_COMPARE = 3;

// Fixed locale + UTC so server and browser print the same date.
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const formatDate = (iso: string) => dateFormat.format(new Date(iso));

const field =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[13px] text-ink transition-colors placeholder:text-slate-400 hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none";

const resultStyle: Record<CheckResult, { icon: ReactNode; text: string }> = {
  Recorded: { icon: <Check className="h-3.5 w-3.5 text-emerald-600" />, text: "text-ink" },
  "Due for renewal": { icon: <Clock className="h-3.5 w-3.5 text-amber-600" />, text: "text-amber-700" },
  Lapsed: { icon: <X className="h-3.5 w-3.5 text-red-500" />, text: "text-red-600" },
  "Not yet recorded": { icon: <CircleDashed className="h-3.5 w-3.5 text-slate-400" />, text: "text-slate-500" },
};

function CheckResultLabel({ result }: { result: CheckResult }) {
  const s = resultStyle[result];
  return (
    <span className={`inline-flex items-center gap-1.5 ${s.text}`}>
      {s.icon}
      {result}
    </span>
  );
}

function Toggle({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[13px] text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 cursor-pointer accent-[#0b1220]" />
      {children}
    </label>
  );
}

function Select<T extends string>({ label, value, onChange, hint, children }: { label: string; value: T; onChange: (v: T) => void; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-[12px] font-bold text-ink">{label}</span>
      <span className="relative mt-1.5 block">
        <select value={value} onChange={(e) => onChange(e.target.value as T)} className={`${field} cursor-pointer appearance-none pr-9`}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
      {hint && <span className="mt-1 block text-[11px] text-slate-500">{hint}</span>}
    </label>
  );
}

const modes = (p: ExampleProvider) => [p.premises && "At their premises", p.mobile && "Mobile service"].filter(Boolean).join(", ");

function ProviderCard({ p, compared, compareFull, onCompare }: { p: ExampleProvider; compared: boolean; compareFull: boolean; onCompare: () => void }) {
  const [open, setOpen] = useState(false);
  const status = verificationStatuses[p.status];
  const otherServices = p.verifiedFor && p.services.some((s) => !p.verifiedFor!.includes(s));

  return (
    <li className="group flex overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-brand/60 hover:shadow-[0_16px_32px_-24px_rgba(15,23,42,0.4)]">
      <div className="relative w-24 shrink-0 overflow-hidden bg-slate-100 sm:w-[140px]">
        {p.image ? (
          <Image src={p.image} alt="" fill sizes="140px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        ) : (
          <Store className="absolute top-1/2 left-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-slate-300" aria-hidden />
        )}
      </div>
      <div className="min-w-0 flex-1 p-4">
        <h3 className="flex flex-wrap items-center gap-2 text-[14px] font-bold text-ink">
          {p.name}
          <span className="rounded border border-dashed border-brand bg-brand-light px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-gold">EXAMPLE</span>
        </h3>
        <p className="mt-0.5 text-[12px] text-slate-500">
          {p.town} · {p.services.join(", ")} · {modes(p)}
        </p>
        <p className="mt-2 text-[13px]">
          <StatusDot tone={status.tone} label={p.verifiedFor ? `Verified for ${p.verifiedFor.join(", ")}` : status.label} />
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          Checks last recorded {formatDate(p.checkedOn)}.{otherServices && " Other services aren't covered."}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-300 px-3.5 text-[12px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand"
          >
            View checks
            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </button>
          <label className={`flex items-center gap-2 text-[12px] font-semibold text-ink ${compareFull && !compared ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
            <input type="checkbox" checked={compared} disabled={compareFull && !compared} onChange={onCompare} className="h-4 w-4 cursor-pointer accent-[#0b1220] disabled:cursor-not-allowed" />
            Compare
          </label>
        </div>
        <div className={`grid transition-[grid-template-rows] duration-400 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <div className="overflow-hidden">
            <dl className="mt-3 divide-y divide-slate-100 rounded-lg bg-slate-50 px-3 text-[12px]">
              {checkNames.map((c) => (
                <div key={c} className="flex items-center justify-between gap-3 py-2">
                  <dt className="text-slate-600">{c}</dt>
                  <dd>
                    <CheckResultLabel result={p.checks[c]} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[11px] text-slate-500">Documents themselves are never shown — only what was recorded and when.</p>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function ProviderBrowser() {
  const [area, setArea] = useState("");
  const [service, setService] = useState<Service | "Any">("Any");
  const [sort, setSort] = useState<SortOption>("Relevance");
  const [onlyCurrent, setOnlyCurrent] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [premises, setPremises] = useState(false);
  const [insured, setInsured] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);

  const results = useMemo(() => {
    const q = area.trim().toLowerCase();
    const list = exampleProviders.filter(
      (p) =>
        (!q || p.town.toLowerCase().includes(q)) &&
        (service === "Any" || p.services.includes(service)) &&
        (!onlyCurrent || verificationStatuses[p.status].current) &&
        (!mobile || p.mobile) &&
        (!premises || p.premises) &&
        (!insured || p.checks["Liability insurance"] === "Recorded"),
    );
    if (sort === "Most recently checked") return [...list].sort((a, b) => b.checkedOn.localeCompare(a.checkedOn));
    if (sort === "Name (A–Z)") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [area, service, sort, onlyCurrent, mobile, premises, insured]);

  const currentCount = results.filter((p) => verificationStatuses[p.status].current).length;
  const compared = exampleProviders.filter((p) => compare.includes(p.id));

  const toggleCompare = (id: string) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id].slice(0, MAX_COMPARE)));

  return (
    <>
      <Reveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_48px_-32px_rgba(15,23,42,0.35)]">
          <div className="grid gap-4 sm:grid-cols-3 lg:max-w-3xl">
            <label className="block">
              <span className="text-[12px] font-bold text-ink">Town, city or area</span>
              <input value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. Leeds" className={`mt-1.5 ${field}`} />
            </label>
            <Select label="Service" value={service} onChange={setService}>
              <option value="Any">Any service</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
            <Select label="Sort" value={sort} onChange={setSort} hint="No paid placement. Ratings aren't used.">
              {sortOptions.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Toggle checked={onlyCurrent} onChange={setOnlyCurrent}>
              Only currently verified
            </Toggle>
            <Toggle checked={mobile} onChange={setMobile}>
              Mobile service
            </Toggle>
            <Toggle checked={premises} onChange={setPremises}>
              At their premises
            </Toggle>
            <Toggle checked={insured} onChange={setInsured}>
              Insurance checked
            </Toggle>
          </div>
        </div>
      </Reveal>

      <div className="mt-14">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">Providers</h2>
        <p className="mt-1 text-[13px] text-slate-600" aria-live="polite">
          <span className="font-bold text-ink">
            {results.length} provider{results.length === 1 ? "" : "s"}
          </span>{" "}
          {onlyCurrent ? "with current verification" : `· ${currentCount} with current verification`}
        </p>
        <p className="mt-2 text-[11px] text-slate-500">Each card shows when its checks were last recorded. Statuses are refreshed when this page loads, not continuously.</p>
      </div>

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {results.map((p) => (
            <ProviderCard key={p.id} p={p} compared={compare.includes(p.id)} compareFull={compare.length >= MAX_COMPARE} onCompare={() => toggleCompare(p.id)} />
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center text-[13px] text-slate-500">
          No providers match. Try a wider area, another service, or untick “Only currently verified”.
        </p>
      )}

      {compared.length > 0 && (
        <div id="compare-providers" className="mt-8 scroll-mt-40 animate-fade-up rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[15px] font-bold text-ink">
              Compare checks <span className="font-normal text-slate-500">({compared.length} of {MAX_COMPARE})</span>
            </h3>
            <button type="button" onClick={() => setCompare([])} className="text-[12px] font-semibold text-slate-600 underline underline-offset-2 hover:text-ink">
              Clear
            </button>
          </div>
          {compared.length < 2 ? (
            <p className="mt-2 text-[12px] text-slate-500">Tick Compare on another provider to see them side by side.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-[12px]">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th scope="col" className="py-2 pr-4 font-semibold text-slate-500">
                      Check
                    </th>
                    {compared.map((p) => (
                      <th key={p.id} scope="col" className="py-2 pr-4 font-bold text-ink">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <th scope="row" className="py-2 pr-4 font-normal text-slate-600">
                      Status
                    </th>
                    {compared.map((p) => (
                      <td key={p.id} className="py-2 pr-4">
                        <StatusDot tone={verificationStatuses[p.status].tone} label={verificationStatuses[p.status].label} />
                      </td>
                    ))}
                  </tr>
                  {checkNames.map((c) => (
                    <tr key={c}>
                      <th scope="row" className="py-2 pr-4 font-normal text-slate-600">
                        {c}
                      </th>
                      {compared.map((p) => (
                        <td key={p.id} className="py-2 pr-4">
                          <CheckResultLabel result={p.checks[c]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="py-2 pr-4 font-normal text-slate-600">
                      Last recorded
                    </th>
                    {compared.map((p) => (
                      <td key={p.id} className="py-2 pr-4 text-ink">
                        {formatDate(p.checkedOn)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </>
  );
}
