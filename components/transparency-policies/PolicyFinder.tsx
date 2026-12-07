"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { audiences, policies, topics, type Topic } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** Filter the policy list by audience, topic and text. */
export default function PolicyFinder() {
  const [who, setWho] = useState<(typeof audiences)[number]>("Anyone");
  const [topic, setTopic] = useState<Topic | "all">("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return policies
      .filter((p) => who === "Anyone" || p.audience === "Everyone" || p.audience === who)
      .filter((p) => topic === "all" || p.topic === topic)
      .filter((p) => !q || p.title.toLowerCase().includes(q) || p.key.toLowerCase().includes(q) || (p.version ?? "").toLowerCase().includes(q));
  }, [who, topic, query]);

  const reset = () => {
    setWho("Anyone");
    setTopic("all");
    setQuery("");
  };

  return (
    <div className="mt-8">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="tp-who" className="block text-[12px] font-semibold text-ink">
            I&apos;m a
          </label>
          <select id="tp-who" value={who} onChange={(e) => setWho(e.target.value as (typeof audiences)[number])} className={`${field} mt-1.5`}>
            {audiences.map((a) => (
              <option key={a} value={a}>
                {a === "Anyone" ? "Anyone" : a.slice(0, -1)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tp-topic" className="block text-[12px] font-semibold text-ink">
            Topic
          </label>
          <select id="tp-topic" value={topic} onChange={(e) => setTopic(e.target.value as Topic | "all")} className={`${field} mt-1.5`}>
            <option value="all">All topics</option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tp-search" className="block text-[12px] font-semibold text-ink">
            Search
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input id="tp-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className={`${field} pr-9 pl-9`} />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute top-1/2 right-2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-ink">
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <p aria-live="polite" className="mt-3 text-[13px] text-slate-600">
        {visible.length} {visible.length === 1 ? "policy" : "policies"}
      </p>

      {visible.length === 0 ? (
        <div className="mt-3 animate-fade-up rounded-2xl border border-dashed border-slate-300 p-6 text-center text-[13px] text-slate-600">
          No policy matches.{" "}
          <button type="button" onClick={reset} className="font-semibold text-ink underline underline-offset-2 hover:text-gold">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {visible.map((p, i) => (
            <article
              key={p.key}
              className="group animate-fade-up rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]"
              style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-[14px] font-bold text-ink">
                  <Link href={p.href} className="underline decoration-slate-300 underline-offset-4 transition-colors group-hover:decoration-gold hover:text-gold">
                    {p.title}
                  </Link>
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full border border-slate-400" /> Proposed — not in effect
                </span>
              </div>
              <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-0.5 text-[12px] sm:grid-cols-4">
                {[
                  { k: "Applies to", v: p.audience },
                  { k: "Version", v: p.version ?? "—" },
                  { k: "Effective", v: "No effective date set" },
                  { k: "Key", v: p.key },
                ].map((d) => (
                  <div key={d.k}>
                    <dt className="text-[11px] font-semibold text-slate-500">{d.k}</dt>
                    <dd className={`text-ink ${d.k === "Key" ? "font-mono text-[11px]" : ""}`}>{d.v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
