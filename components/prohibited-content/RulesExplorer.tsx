"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { regions, type RegionName } from "@/lib/region";
import { ruleFor, rules, statusLabel, type RuleStatus } from "./data";

const field =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const statusTone: Record<RuleStatus, string> = { "not-allowed": "text-red-700", restricted: "text-amber-700" };
const dotTone: Record<RuleStatus, string> = { "not-allowed": "bg-red-600", restricted: "bg-amber-500" };

/** Filterable list of prohibited and restricted categories for a chosen market. */
export default function RulesExplorer() {
  const [market, setMarket] = useState<RegionName>("United Kingdom");
  const [query, setQuery] = useState("");
  const [show, setShow] = useState<"all" | RuleStatus>("all");
  const [open, setOpen] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rules
      .map((r) => ({ rule: r, ...ruleFor(r, market) }))
      .filter((r) => show === "all" || r.status === show)
      .filter((r) => !q || r.rule.title.toLowerCase().includes(q) || r.rule.keywords.some((k) => k.includes(q) || q.includes(k)) || r.rule.examples.some((e) => e.toLowerCase().includes(q)));
  }, [market, query, show]);

  return (
    <div className="mt-8">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="pc-market" className="block text-[12px] font-semibold text-ink">
            Market
          </label>
          <select id="pc-market" value={market} onChange={(e) => setMarket(e.target.value as RegionName)} className={`${field} mt-1.5`}>
            {regions.map((r) => (
              <option key={r.code}>{r.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pc-search" className="block text-[12px] font-semibold text-ink">
            Search
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input id="pc-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. airbag, exhaust" className={`${field} pr-9 pl-9`} />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute top-1/2 right-2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-ink">
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="pc-show" className="block text-[12px] font-semibold text-ink">
            Show
          </label>
          <select id="pc-show" value={show} onChange={(e) => setShow(e.target.value as "all" | RuleStatus)} className={`${field} mt-1.5`}>
            <option value="all">All</option>
            <option value="not-allowed">Not allowed</option>
            <option value="restricted">Restricted</option>
          </select>
        </div>
      </div>

      <p aria-live="polite" className="mt-3 text-[13px] text-slate-600">
        {visible.length} {visible.length === 1 ? "category" : "categories"} · {market}
      </p>

      {visible.length === 0 ? (
        <div className="mt-3 animate-fade-up rounded-2xl border border-dashed border-slate-300 p-6 text-center text-[13px] text-slate-600">
          No category matches. Most items are allowed — use{" "}
          <a href="#check" className="font-semibold text-ink underline underline-offset-2 hover:text-gold">
            Check before listing
          </a>{" "}
          if you&apos;re unsure.
        </div>
      ) : (
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {visible.map(({ rule, status, summary }, i) => {
            const expanded = open === rule.id;
            return (
              <article
                key={`${rule.id}-${market}`}
                className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]"
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-[14px] font-bold text-ink">{rule.title}</h3>
                  <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${statusTone[status]}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${dotTone[status]}`} /> {statusLabel[status]}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] text-slate-600">{summary}</p>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`pc-ex-${rule.id}`}
                  onClick={() => setOpen(expanded ? null : rule.id)}
                  className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-blue-700 transition-colors hover:text-gold"
                >
                  Examples and why <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                </button>
                {expanded && (
                  <div id={`pc-ex-${rule.id}`} className="mt-2 animate-fade-up rounded-lg bg-slate-50 p-3 text-[12px] text-ink">
                    <ul className="list-disc space-y-1 pl-4">
                      {rule.examples.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                    <p className="mt-2 text-slate-600">
                      <strong className="font-semibold text-ink">Why:</strong> {rule.why}
                    </p>
                    <a href="#report" className="mt-2 inline-block font-semibold text-blue-700 underline underline-offset-2 hover:text-gold">
                      Seen a listing like this? Report it
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
