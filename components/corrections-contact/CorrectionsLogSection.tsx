"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type CorrectionOutcomeType =
  | "correction"
  | "substantial-update"
  | "clarification"
  | "no-change";

export type CorrectionLogEntry = {
  id: string;
  outcomeType: CorrectionOutcomeType;
  outcomeLabel: string;
  date: string;
  title: string;
  titleHref?: string;
  subtitle: string;
  beforeValue: string;
  afterValue: string;
  changeSummary: string;
  contentId: string;
  revision: string;
  notePublished: string;
  copiesElsewhere: string;
};

const DEFAULT_CORRECTION_ENTRIES: CorrectionLogEntry[] = [
  {
    id: "in-rr-yh-q3-r4",
    outcomeType: "correction",
    outcomeLabel: "Correction",
    date: "12 Oct 2026",
    title: "Regional Reports — Yorkshire and the Humber, Q3 2026",
    titleHref: "/regional-reports/yorkshire-and-the-humber-q3-2026",
    subtitle: "Hybrid median asking price",
    beforeValue: "£19,560",
    afterValue: "£19,650",
    changeSummary: "Transcription error. Analysis unchanged.",
    contentId: "IN-RR-YH-Q3",
    revision: "r3 → r4",
    notePublished: "12 Oct 2026, 14:10",
    copiesElsewhere: "Partner feed: update sent, not yet confirmed",
  },
  {
    id: "in-dep-01-r8",
    outcomeType: "substantial-update",
    outcomeLabel: "Substantial update",
    date: "27 Nov 2026",
    title: "Depreciation & Resale",
    titleHref: "/depreciation-and-resale",
    subtitle: "Added change from previous year",
    beforeValue: "—",
    afterValue: "New column showing appreciation",
    changeSummary: "Makes rises in value visible. Method unchanged.",
    contentId: "IN-DEP-01",
    revision: "r7 → r8",
    notePublished: "27 Nov 2026, 09:00",
    copiesElsewhere: "Not syndicated",
  },
  {
    id: "in-sd-ifaq-r3",
    outcomeType: "clarification",
    outcomeLabel: "Clarification",
    date: "27 Nov 2026",
    title: "Supply & Demand — FAQ",
    titleHref: "/supply-and-demand#faq",
    subtitle: '"Does more enquiries mean prices will rise?"',
    beforeValue: "Question wording",
    afterValue: '"Do more enquiries tell you where prices are heading?"',
    changeSummary: "Clearer wording; the answer didn't change.",
    contentId: "IN-SD-IFAQ",
    revision: "r2 → r3",
    notePublished: "27 Nov 2026, 09:05",
    copiesElsewhere: "Not syndicated",
  },
  {
    id: "in-ev-ps-r5",
    outcomeType: "no-change",
    outcomeLabel: "No change",
    date: "20 Nov 2026",
    title: "EV Adoption — plug-in share",
    titleHref: "/ev-adoption",
    subtitle: "Reported as including hybrids",
    beforeValue: "—",
    afterValue: "—",
    changeSummary: "Checked: non-plug-in hybrids are excluded, as stated.",
    contentId: "IN-EV-PS",
    revision: "r5 (unchanged)",
    notePublished: "20 Nov 2026, 16:30",
    copiesElsewhere: "Not applicable",
  },
];

const OUTCOME_FILTER_OPTIONS: {
  value: "all" | CorrectionOutcomeType;
  label: string;
}[] = [
  { value: "all", label: "All outcomes" },
  { value: "correction", label: "Correction" },
  { value: "substantial-update", label: "Substantial update" },
  { value: "clarification", label: "Clarification" },
  { value: "no-change", label: "No change" },
];

function OutcomeIndicator({
  type,
  label,
}: {
  type: CorrectionOutcomeType;
  label: string;
}) {
  if (type === "correction") {
    return (
      <span className="inline-flex items-center gap-1.5 font-bold text-red-700">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-red-600"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (type === "substantial-update" || type === "clarification") {
    return (
      <span className="inline-flex items-center gap-1.5 font-bold text-amber-800">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
        />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 font-bold text-slate-500">
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-slate-400"
      />
      <span>{label}</span>
    </span>
  );
}

type CorrectionsLogSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  badgeText?: string;
  filterLabel?: string;
  entries?: CorrectionLogEntry[];
  footerNote?: ReactNode;
  className?: string;
};

export default function CorrectionsLogSection({
  id = "corrections-log",
  eyebrow = "Public record",
  title = "Corrections log",
  description = "Every material change to Insights content.",
  badgeText = "EXAMPLES",
  filterLabel = "Show",
  entries = DEFAULT_CORRECTION_ENTRIES,
  footerNote = "Copies shared or republished elsewhere may not update straight away.",
  className = "bg-white",
}: CorrectionsLogSectionProps) {
  const [selectedOutcome, setSelectedOutcome] = useState<
    "all" | CorrectionOutcomeType
  >("all");

  const filteredEntries = useMemo(() => {
    if (selectedOutcome === "all") return entries;
    return entries.filter((entry) => entry.outcomeType === selectedOutcome);
  }, [entries, selectedOutcome]);

  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-20 ${className}`}>
      <div className={container}>
        <Reveal delay={40}>
          <SectionTitle
            eyebrow={eyebrow}
            title={title}
            description={
              <span className="inline-flex flex-wrap items-center gap-2">
                <span>{description}</span>
                {badgeText && (
                  <span className="rounded border border-dashed border-amber-300 bg-amber-100/90 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-900 uppercase">
                    {badgeText}
                  </span>
                )}
              </span>
            }
          />
        </Reveal>

        <Reveal delay={75}>
          {/* Outcome Filter Dropdown */}
          <div className="mt-6 max-w-44">
            <label
              htmlFor="corrections-outcome-filter"
              className="mb-1.5 block text-[11px] font-bold text-ink"
            >
              {filterLabel}
            </label>

            <div className="relative">
              <select
                id="corrections-outcome-filter"
                value={selectedOutcome}
                onChange={(e) =>
                  setSelectedOutcome(
                    e.target.value as "all" | CorrectionOutcomeType,
                  )
                }
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
              >
                {OUTCOME_FILTER_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          {/* Entry Counter */}
          <p className="mt-3 text-[11px] font-medium text-slate-500">
            {filteredEntries.length}{" "}
            {filteredEntries.length === 1 ? "entry" : "entries"}
          </p>
        </Reveal>

        {/* Correction Cards Stack */}
        <div className="mt-3 space-y-4">
          {filteredEntries.length === 0 ? (
            <div className="rounded-3xl border border-slate-200/80 bg-white px-6 py-10 text-center text-xs text-slate-400 shadow-2xs">
              No entries match the selected outcome filter.
            </div>
          ) : (
            filteredEntries.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 35}>
                <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-colors hover:border-slate-300/90 sm:p-7">
                  {/* Top Row: Outcome Indicator + Date */}
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <OutcomeIndicator
                      type={entry.outcomeType}
                      label={entry.outcomeLabel}
                    />
                    <span className="font-medium text-slate-400">
                      {entry.date}
                    </span>
                  </div>

                  {/* Entry Title */}
                  <h3 className="mt-2 text-xs font-extrabold text-ink sm:text-sm">
                    {entry.titleHref ? (
                      <Link
                        href={entry.titleHref}
                        className="underline decoration-slate-400 underline-offset-2 transition-colors hover:decoration-ink"
                      >
                        {entry.title}
                      </Link>
                    ) : (
                      <span>{entry.title}</span>
                    )}
                  </h3>

                  {/* Entry Subtitle */}
                  <p className="mt-1 text-xs font-bold text-ink">
                    {entry.subtitle}
                  </p>

                  {/* Before / After Diff Block */}
                  <div className="mt-3 space-y-1 text-xs">
                    <div className="flex items-baseline gap-4">
                      <span className="w-11 shrink-0 text-[11px] font-medium text-slate-400">
                        Before
                      </span>
                      <span className="font-bold text-ink">
                        {entry.beforeValue}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-4">
                      <span className="w-11 shrink-0 text-[11px] font-medium text-slate-400">
                        After
                      </span>
                      <span className="font-bold text-ink">
                        {entry.afterValue}
                      </span>
                    </div>
                  </div>

                  {/* Change Summary */}
                  <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
                    {entry.changeSummary}
                  </p>

                  {/* Audit Metadata Block */}
                  <dl className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs">
                    <div className="flex flex-wrap items-baseline gap-4">
                      <dt className="w-28 shrink-0 text-[11px] font-medium text-slate-400">
                        Content ID
                      </dt>
                      <dd className="font-bold text-ink">{entry.contentId}</dd>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-4">
                      <dt className="w-28 shrink-0 text-[11px] font-medium text-slate-400">
                        Revision
                      </dt>
                      <dd className="font-bold text-ink">{entry.revision}</dd>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-4">
                      <dt className="w-28 shrink-0 text-[11px] font-medium text-slate-400">
                        Note published
                      </dt>
                      <dd className="font-bold text-ink">
                        {entry.notePublished}
                      </dd>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-4">
                      <dt className="w-28 shrink-0 text-[11px] font-medium text-slate-400">
                        Copies elsewhere
                      </dt>
                      <dd className="font-bold text-ink">
                        {entry.copiesElsewhere}
                      </dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            ))
          )}
        </div>

        {footerNote && (
          <Reveal delay={140}>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              {footerNote}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
