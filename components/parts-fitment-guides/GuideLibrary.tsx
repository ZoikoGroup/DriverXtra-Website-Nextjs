"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AlertTriangle, BookOpen, CircleCheck, ClipboardList, Search, Shuffle, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { container } from "@/components/ui/SectionTitle";
import type { Guide, Risk, risks as defaultRisks } from "./data";

type RiskMap = typeof defaultRisks;

export type GuideLibraryProps = {
  guides: Guide[];
  risks: RiskMap;
  /** Show the Topic filter (Parts guides) or leave it out (Service guides). */
  showTopic?: boolean;
  placeholder: string;
  idPrefix: string;
  headings: { decides: string; have: string; mixups: string; professional: string };
  footnote: string;
};

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

function RiskTag({ risk, risks }: { risk: Risk; risks: RiskMap }) {
  const r = risks[risk];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${r.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${r.dot}`} /> {r.label}
    </span>
  );
}

/** Guide library (search + filters) and the reader below it. Reading happens on this page — no VIN, nothing saved. */
export default function GuideLibrary({ guides, risks, showTopic = true, placeholder, idPrefix, headings, footnote }: GuideLibraryProps) {
  const riskIds = Object.keys(risks) as Risk[];
  const topics = useMemo(() => Array.from(new Set(guides.map((g) => g.topic))), [guides]);
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("");
  const [risk, setRisk] = useState<Risk | "">("");
  const [open, setOpen] = useState<Guide | null>(null);
  const readerRef = useRef<HTMLElement>(null);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return guides.filter(
      (g) =>
        (!topic || g.topic === topic) &&
        (!risk || g.risk === risk) &&
        (!t || [g.title, g.topic, g.summary, ...g.decides].some((s) => s.toLowerCase().includes(t))),
    );
  }, [guides, q, topic, risk]);

  const read = (g: Guide) => {
    setOpen(g);
    requestAnimationFrame(() => readerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const clear = () => {
    setQ("");
    setTopic("");
    setRisk("");
  };

  return (
    <>
      <section id="library" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">Guide library</h2>
          </Reveal>
          <div className={`mt-6 grid gap-3 ${showTopic ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:max-w-3xl"}`}>
            <div>
              <label htmlFor={`${idPrefix}-search`} className="block text-[12px] font-semibold text-ink">
                Search
              </label>
              <div className="relative mt-1.5">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                <input id={`${idPrefix}-search`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} className={`${field} pl-9`} />
              </div>
            </div>
            {showTopic && (
            <div>
              <label htmlFor={`${idPrefix}-topic`} className="block text-[12px] font-semibold text-ink">
                Topic
              </label>
              <select id={`${idPrefix}-topic`} value={topic} onChange={(e) => setTopic(e.target.value)} className={`${field} mt-1.5`}>
                <option value="">All topics</option>
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            )}
            <div>
              <label htmlFor={`${idPrefix}-risk`} className="block text-[12px] font-semibold text-ink">
                Risk
              </label>
              <select id={`${idPrefix}-risk`} value={risk} onChange={(e) => setRisk(e.target.value as Risk | "")} className={`${field} mt-1.5`}>
                <option value="">Any</option>
                {riskIds.map((r) => (
                  <option key={r} value={r}>
                    {risks[r].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-3 text-[13px] text-ink" aria-live="polite">
            {list.length} guide{list.length === 1 ? "" : "s"}
          </p>

          {list.length === 0 ? (
            <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-[13px] text-slate-500">
              <Shuffle className="h-5 w-5 text-slate-400" aria-hidden />
              <p className="mt-2">No guides match. Try another word or clear the filters.</p>
              <button type="button" onClick={clear} className="mt-3 rounded-full border border-slate-300 px-4 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:border-ink">
                Clear filters
              </button>
            </div>
          ) : (
            <ul className={`mt-3 grid gap-4 sm:grid-cols-2 ${showTopic ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {list.map((g, i) => (
                <li key={g.id} className="animate-fade-up" style={{ animationDelay: `${(i % (showTopic ? 4 : 3)) * 60}ms` }}>
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)] ${
                      open?.id === g.id ? "border-brand ring-2 ring-brand/30" : "border-slate-200 hover:border-brand/60"
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={g.image} alt={g.imageAlt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                    </div>
                    <div className="flex flex-1 flex-col p-3">
                      <RiskTag risk={g.risk} risks={risks} />
                      <h3 className="mt-1 text-[14px] font-bold text-ink">{g.title}</h3>
                      <p className="mt-1.5 text-[11px] text-slate-500">
                        {g.topic} · version {g.version} · reviewed {g.reviewed}
                      </p>
                      <p className="mt-3 flex-1 text-[12px] text-slate-600">{g.summary}</p>
                      <button
                        type="button"
                        onClick={() => read(g)}
                        className="btn-shine mt-3 h-10 w-full rounded-full bg-navy text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                      >
                        Read guide<span className="sr-only">: {g.title}</span>
                      </button>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section id="reading" ref={readerRef} className="scroll-mt-28 bg-slate-50 py-16" aria-live="polite">
        <div className={container}>
          {open ? (
            <article key={open.id} className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.35)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <RiskTag risk={open.risk} risks={risks} />
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">{open.title}</h2>
                  <p className="mt-1 text-[12px] text-slate-500">
                    {open.topic} · version {open.version} · reviewed {open.reviewed} · educational only
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition-colors hover:border-ink hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden /> Close guide
                </button>
              </div>

              <p className={`mt-4 flex items-start gap-2 rounded-xl border px-4 py-3 text-[13px] ${open.risk === "everyday" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : open.risk === "care" ? "border-amber-200 bg-amber-50 text-amber-900" : "border-red-200 bg-red-50 text-red-900"}`}>
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>
                  <span className="font-semibold">{risks[open.risk].label}.</span> {risks[open.risk].note}
                </span>
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="flex items-center gap-2 text-[14px] font-bold text-ink">
                    <BookOpen className="h-4 w-4 text-slate-500" aria-hidden /> {headings.decides}
                  </h3>
                  <ul className="mt-2 space-y-2 text-[13px] text-slate-600">
                    {open.decides.map((d) => (
                      <li key={d} className="flex gap-2">
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-[14px] font-bold text-ink">
                    <ClipboardList className="h-4 w-4 text-slate-500" aria-hidden /> {headings.have}
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] text-slate-600">
                    {open.have.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-[14px] font-bold text-ink">
                    <Shuffle className="h-4 w-4 text-slate-500" aria-hidden /> {headings.mixups}
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] text-slate-600">
                    {open.mixups.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-slate-50 p-4 text-[13px]">
                <p className="font-semibold text-ink">{headings.professional}</p>
                <p className="mt-1 text-slate-600">{open.professional}</p>
              </div>
              <p className="mt-4 text-[11px] text-slate-500">{footnote}</p>
            </article>
          ) : (
            <>
              <Reveal>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink">Reading a guide</h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-2 text-[14px] text-slate-600">Open a guide above to read it here.</p>
              </Reveal>
            </>
          )}
        </div>
      </section>
    </>
  );
}
