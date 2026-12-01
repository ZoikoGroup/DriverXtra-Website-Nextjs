"use client";

import { useEffect, useId, useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import {
  allItems,
  groups,
  marks,
  markets,
  services,
  workModes,
  type Item,
  type Mark,
  type Market,
  type Service,
  type WorkMode,
} from "./data";

const STORAGE_KEY = "dx-provider-requirements";

type Saved = { service: Service | ""; market: Market | ""; mode: WorkMode | ""; marks: Record<string, Mark> };
const empty: Saved = { service: "", market: "", mode: "", marks: {} };

type Badge = { label: string; className: string; dot: string };

const badge = {
  required: { label: "Required", className: "text-red-700", dot: "bg-red-600" },
  unconfirmed: { label: "Not yet confirmed", className: "text-slate-500", dot: "border border-slate-400" },
  depends: { label: "Depends on your service", className: "text-amber-700", dot: "bg-amber-500" },
  mayApply: { label: "May apply to your service", className: "text-amber-700", dot: "bg-amber-500" },
  unlikely: { label: "Unlikely for your service", className: "text-slate-500", dot: "border border-slate-400" },
} satisfies Record<string, Badge>;

function badgeFor(item: Item, service: Service | ""): Badge {
  if (item.requirement === "required") return badge.required;
  if (!service) return badge[item.requirement];
  if (item.relevantTo && !item.relevantTo.includes(service)) return badge.unlikely;
  return badge.mayApply;
}

function itemText(item: Item, mode: WorkMode | "") {
  if (item.id !== "service-area") return item.text;
  if (mode === "Mobile — at the customer's location") return "Shows the areas your mobile service covers.";
  if (mode === "At my premises") return "Shows the premises where you work.";
  return item.text;
}

function Select<T extends string>({
  label,
  placeholder,
  value,
  options,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: T | "";
  options: readonly T[];
  onChange: (v: T | "") => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-[12px] font-semibold text-ink">
        {label}
      </label>
      <span className="relative mt-1.5 block">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value as T | "")}
          className="w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pr-9 pl-3 text-[13px] text-ink transition-colors hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none"
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
    </div>
  );
}

function ItemCard({
  item,
  service,
  mode,
  mark,
  onMark,
}: {
  item: Item;
  service: Service | "";
  mode: WorkMode | "";
  mark?: Mark;
  onMark: (m: Mark | undefined) => void;
}) {
  const [open, setOpen] = useState(false);
  const b = badgeFor(item, service);
  const panelId = `${item.id}-examples`;

  return (
    <article
      className={`h-full rounded-xl border bg-white p-4 transition-all duration-300 hover:shadow-[0_16px_32px_-24px_rgba(15,23,42,0.4)] ${
        mark === "Prepared" ? "border-emerald-300" : mark === "Needs evidence" ? "border-amber-300" : "border-slate-200 hover:border-brand/60"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-[13px] font-bold text-ink">{item.title}</h4>
        <span key={b.label} className={`inline-flex shrink-0 animate-fade-up items-center gap-1.5 text-[11px] ${b.className}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${b.dot}`} aria-hidden />
          {b.label}
        </span>
      </div>
      <p className="mt-1 text-[12px] text-slate-600">{itemText(item, mode)}</p>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 transition-colors hover:text-gold"
      >
        Examples and source
        <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={panelId} className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <dl className="mt-2 space-y-1 rounded-lg bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600">
            <div>
              <dt className="inline font-semibold text-ink">Examples: </dt>
              <dd className="inline">{item.examples}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-ink">Checked with: </dt>
              <dd className="inline">{item.source}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div role="radiogroup" aria-label={`Mark ${item.title}`} className="mt-3 flex flex-wrap gap-1.5">
        {marks.map((m) => {
          const active = mark === m;
          return (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onMark(active ? undefined : m)}
              className={`rounded-md border px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 active:scale-95 ${
                active
                  ? m === "Prepared"
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : m === "Needs evidence"
                      ? "border-amber-500 bg-amber-500 text-ink"
                      : "border-slate-700 bg-slate-700 text-white"
                  : "border-slate-200 bg-white text-ink hover:border-brand hover:bg-brand-light"
              }`}
            >
              {m}
            </button>
          );
        })}
      </div>
    </article>
  );
}

export default function RequirementsChecklist() {
  const [state, setState] = useState<Saved>(empty);
  const [loaded, setLoaded] = useState(false);

  // Restore after mount so server and client render the same markup.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...empty, ...(JSON.parse(raw) as Saved) });
    } catch {
      // Storage unavailable or corrupt — start fresh.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Marks still work for this page view.
    }
  }, [state, loaded]);

  const update = (patch: Partial<Saved>) => setState((s) => ({ ...s, ...patch }));
  const setMark = (id: string, m: Mark | undefined) =>
    setState((s) => {
      const next = { ...s.marks };
      if (m) next[id] = m;
      else delete next[id];
      return { ...s, marks: next };
    });

  const total = allItems.length;
  const marked = Object.keys(state.marks).length;
  const needEvidence = Object.values(state.marks).filter((m) => m === "Needs evidence").length;
  const requiredOpen = allItems.filter((i) => i.requirement === "required" && state.marks[i.id] !== "Prepared").length;
  const pct = Math.round((marked / total) * 100);

  return (
    <>
      <Reveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_48px_-32px_rgba(15,23,42,0.35)]">
          <div className="grid gap-4 sm:grid-cols-3 lg:max-w-3xl">
            <Select label="Service you'll offer" placeholder="Choose a service" value={state.service} options={services} onChange={(service) => update({ service })} />
            <Select label="Market" placeholder="Choose a market" value={state.market} options={markets} onChange={(market) => update({ market })} />
            <Select label="How you work" placeholder="Choose" value={state.mode} options={workModes} onChange={(mode) => update({ mode })} />
          </div>
          <p key={`${state.service}|${state.market}`} className="mt-4 animate-fade-up text-[12px] text-slate-500" aria-live="polite">
            {state.service && state.market
              ? `${state.market} · criteria proposed, not yet published. "May apply" isn't a confirmed requirement.`
              : 'Choose a service and market to see which items apply. Until then, many show as "not yet confirmed".'}
          </p>
        </div>
      </Reveal>

      <div id="requirements" className="scroll-mt-28 pt-16">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold text-gold">
            <span className="h-px w-6 bg-brand" />
            Requirements
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-ink sm:text-4xl">What may be asked for</h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600">Mark each item as you prepare. Your marks stay in this browser tab only.</p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13px] text-slate-600" aria-live="polite">
                <strong className="text-ink">
                  {marked} of {total} items marked
                </strong>{" "}
                · {needEvidence} need evidence · {requiredOpen} required items not yet prepared
              </p>
              {marked > 0 && (
                <button
                  type="button"
                  onClick={() => update({ marks: {} })}
                  className="inline-flex animate-fade-up items-center gap-1.5 text-[12px] font-semibold text-slate-500 transition-colors hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear marks
                </button>
              )}
            </div>
            <div
              className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-label="Checklist marked"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 text-[11px] text-slate-500">This shows how much of the checklist you&apos;ve marked — not a chance of approval.</p>
          </div>
        </Reveal>

        {groups.map((g) => (
          <section key={g.title} aria-labelledby={`grp-${g.title}`} className="mt-8">
            <Reveal>
              <h3 id={`grp-${g.title}`} className="text-[14px] font-bold text-ink">
                {g.title}
              </h3>
            </Reveal>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {g.items.map((item, i) => (
                <Reveal key={item.id} delay={i * 70} className="h-full">
                  <ItemCard item={item} service={state.service} mode={state.mode} mark={state.marks[item.id]} onMark={(m) => setMark(item.id, m)} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
