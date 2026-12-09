"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Lightbulb, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { container } from "@/components/ui/SectionTitle";
import { explainers, type Category, type Explainer } from "./data";

const tabs: ("All" | Category)[] = ["All", "Finance", "Insurance"];

/** Explainer cards with All / Finance / Insurance tabs, and the reader below them. */
export default function ExplainerLibrary() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [open, setOpen] = useState<Explainer | null>(null);
  const readerRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const list = tab === "All" ? explainers : explainers.filter((e) => e.category === tab);

  const read = (e: Explainer) => {
    setOpen(e);
    requestAnimationFrame(() => readerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  // Arrow keys move between tabs (standard tablist behaviour).
  const onTabKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setTab(tabs[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <section id="explainers" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">Explainers</h2>
          </Reveal>
          <div role="tablist" aria-label="Explainer topics" className="mt-6 flex gap-1 border-b border-slate-200">
            {tabs.map((t, i) => (
              <button
                key={t}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`fx-tab-${t}`}
                aria-selected={tab === t}
                aria-controls="fx-panel"
                tabIndex={tab === t ? 0 : -1}
                onClick={() => setTab(t)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`relative -mb-px px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                  tab === t ? "text-ink after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand" : "text-slate-500 hover:text-ink"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <ul id="fx-panel" role="tabpanel" aria-labelledby={`fx-tab-${tab}`} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((e, i) => (
              <li key={`${tab}-${e.id}`} className="animate-fade-up" style={{ animationDelay: `${(i % 3) * 60}ms` }}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)] ${
                    open?.id === e.id ? "border-brand ring-2 ring-brand/30" : "border-slate-200 hover:border-brand/60"
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={e.image} alt={e.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    <p className="text-[11px] text-slate-500">
                      {e.category} · version {e.version} · reviewed {e.reviewed}
                    </p>
                    <h3 className="mt-1 text-[14px] font-bold text-ink">{e.title}</h3>
                    <p className="mt-2 flex-1 text-[12px] text-slate-600">{e.summary}</p>
                    <button
                      type="button"
                      onClick={() => read(e)}
                      className="btn-shine mt-3 h-10 w-full rounded-full bg-navy text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      Read<span className="sr-only">: {e.title}</span>
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="reading" ref={readerRef} className="scroll-mt-28 bg-slate-50 py-16" aria-live="polite">
        <div className={container}>
          {open ? (
            <article key={open.id} className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.35)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] font-semibold text-slate-500">{open.category}</p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">{open.title}</h2>
                  <p className="mt-1 text-[12px] text-slate-500">
                    Version {open.version} · reviewed {open.reviewed} · education only — not a quote, offer or recommendation
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition-colors hover:border-ink hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden /> Close
                </button>
              </div>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {open.sections.map((s) => (
                  <div key={s.heading}>
                    <h3 className="text-[14px] font-bold text-ink">{s.heading}</h3>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-600">
                      {s.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-6 flex items-start gap-2 rounded-xl border border-brand/40 bg-brand-light px-4 py-3 text-[13px] text-ink">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>
                  <span className="font-semibold">Key point:</span> {open.takeaway}
                </span>
              </p>
            </article>
          ) : (
            <>
              <Reveal>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink">Reading an explainer</h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-2 text-[14px] text-slate-600">Open an explainer above to read it here.</p>
              </Reveal>
            </>
          )}
        </div>
      </section>
    </>
  );
}
