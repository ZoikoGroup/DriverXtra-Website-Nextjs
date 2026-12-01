"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, Info, TriangleAlert } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { drivers, events, uses, type DriverId, type EventId, type UseId } from "./data";

function Field<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | "";
  options: { id: T; label: string }[];
  onChange: (v: T | "") => void;
}) {
  return (
    <label className="block">
      <span className="text-[12px] font-bold text-ink">{label}</span>
      <span className="relative mt-1.5 block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as T | "")}
          className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-9 pl-3 text-[13px] text-ink transition-colors hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none"
        >
          <option value="">Choose</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
    </label>
  );
}

type Answers = { event: EventId | ""; driver: DriverId | ""; use: UseId | "" };

export default function CoverExplorer() {
  const [answers, setAnswers] = useState<Answers>({ event: "", driver: "", use: "" });
  const [shown, setShown] = useState<Answers | null>(null);
  const [error, setError] = useState(false);

  const set = (patch: Partial<Answers>) => setAnswers((a) => ({ ...a, ...patch }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!answers.event) {
      setError(true);
      return;
    }
    setError(false);
    setShown(answers);
  };

  const event = events.find((ev) => ev.id === shown?.event);
  const cautions = [drivers.find((d) => d.id === shown?.driver)?.caution, uses.find((u) => u.id === shown?.use)?.caution].filter(Boolean) as string[];

  return (
    <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
      <Reveal direction="right">
        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <Field label="What happened?" value={answers.event} options={events} onChange={(event) => set({ event })} />
          {error && <p className="-mt-2 text-[12px] text-red-600">Choose what happened first.</p>}
          <Field label="Who was driving?" value={answers.driver} options={drivers} onChange={(driver) => set({ driver })} />
          <Field label="What was the car being used for?" value={answers.use} options={uses} onChange={(use) => set({ use })} />
          <button
            type="submit"
            className="h-10 w-full rounded-full bg-navy text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-ink"
          >
            Show general guidance
          </button>
        </form>
      </Reveal>

      <Reveal direction="left" delay={120}>
        <div aria-live="polite">
          {event ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-[12px] font-semibold text-slate-500">Usually involved</p>
              <p className="mt-1 text-lg font-extrabold text-ink">{event.part}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{event.detail}</p>
              {cautions.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {cautions.map((c) => (
                    <li key={c} className="flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] leading-relaxed text-ink">
                      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      {c}
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-4 text-[11px] text-slate-500">General orientation only — your insurer decides based on your policy and the facts.</p>
            </div>
          ) : (
            <div className="grid min-h-48 place-items-center rounded-2xl border border-dashed border-slate-300 p-6 text-center">
              <div>
                <Info className="mx-auto h-5 w-5 text-slate-400" />
                <p className="mx-auto mt-2 max-w-xs text-[12px] leading-relaxed text-slate-500">Choose what happened to see which part of a policy is usually involved.</p>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
