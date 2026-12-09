"use client";

import { useMemo, useState, type ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type MeasureEvidenceTone = "observed" | "modeled" | "neutral";

export type MethodMeasureSpec = {
  id: string;
  title: string;
  sourceSuite: string;
  sourceHref?: string;
  methodVersion: string;
  effectiveNote: string;
  evidenceLabel: string;
  evidenceTone: MeasureEvidenceTone;
  statusBadge?: string;
  definition: string;
  unit: string;
  denominator: string;
  population: string;
  boundary: string;
  period: string;
  rounding: string;
  limits: string;
};

const DEFAULT_METHOD_MEASURES: MethodMeasureSpec[] = [
  {
    id: "median-asking-price",
    title: "Median asking price",
    sourceSuite: "Regional Reports",
    sourceHref: "/regional-reports",
    methodVersion: "RR-M1",
    effectiveNote: "effective date not set",
    evidenceLabel: "Observed",
    evidenceTone: "observed",
    statusBadge: "DRAFT",
    definition:
      "Middle value of asking prices on active used-car listings in the period.",
    unit: "GBP",
    denominator: "—",
    population: "Active DriverXtra used-car listings, one per vehicle",
    boundary: "Region or district, national statistics boundaries",
    period: "Calendar quarter",
    rounding: "Nearest £10",
    limits: "Asking price isn't sale price. Withheld under 50 listings.",
  },
  {
    id: "median-days-listed",
    title: "Median days listed",
    sourceSuite: "Regional Reports",
    sourceHref: "/regional-reports",
    methodVersion: "RR-M1",
    effectiveNote: "effective date not set",
    evidenceLabel: "Observed",
    evidenceTone: "observed",
    statusBadge: "DRAFT",
    definition:
      "Middle number of calendar days between initial listing publication and removal or period close.",
    unit: "Days",
    denominator: "—",
    population: "Active and closed DriverXtra used-car listings in the period",
    boundary: "Region or district, national statistics boundaries",
    period: "Calendar quarter",
    rounding: "Nearest whole day",
    limits:
      "Reflects listing duration rather than confirmed transaction settlement.",
  },
  {
    id: "active-listings-supply",
    title: "Active listings (supply)",
    sourceSuite: "Supply & Demand",
    sourceHref: "/supply-and-demand",
    methodVersion: "SD-M1",
    effectiveNote: "effective date not set",
    evidenceLabel: "Observed",
    evidenceTone: "observed",
    statusBadge: "DRAFT",
    definition:
      "Count of distinct active vehicle listings visible on the platform during the reporting window.",
    unit: "Listings",
    denominator: "—",
    population: "Deduplicated active DriverXtra vehicle listings",
    boundary: "Region, national, or segment boundary",
    period: "Calendar month or quarter",
    rounding: "Exact integer",
    limits: "Counts listed inventory only; off-platform stock is excluded.",
  },
  {
    id: "days-of-supply",
    title: "Days of supply",
    sourceSuite: "Supply & Demand",
    sourceHref: "/supply-and-demand",
    methodVersion: "SD-M1",
    effectiveNote: "effective date not set",
    evidenceLabel: "Observed",
    evidenceTone: "observed",
    statusBadge: "DRAFT",
    definition:
      "Estimated days required to clear current active listings at the trailing daily delisting pace.",
    unit: "Days",
    denominator: "Average daily listing removals over trailing 30 days",
    population: "Active DriverXtra used-car listings",
    boundary: "Region or fuel/body segment",
    period: "Rolling 30-day window",
    rounding: "1 decimal place",
    limits: "Sensitive to seasonal listing spikes and sparse segment volume.",
  },
  {
    id: "plug-in-share",
    title: "Plug-in share",
    sourceSuite: "EV Adoption",
    sourceHref: "/ev-adoption",
    methodVersion: "EV-M1",
    effectiveNote: "effective date not set",
    evidenceLabel: "Observed",
    evidenceTone: "observed",
    statusBadge: "DRAFT",
    definition:
      "Share of listings or registrations classified as battery-electric or plug-in hybrid.",
    unit: "Percentage (%)",
    denominator: "All classified passenger vehicle listings in the same cohort",
    population: "Active DriverXtra listings with verified powertrain metadata",
    boundary: "Region or national boundary",
    period: "Calendar quarter",
    rounding: "0.1 percentage points",
    limits: "Excludes listings where powertrain type could not be mapped.",
  },
  {
    id: "change-from-list-price",
    title: "Change from list price",
    sourceSuite: "Depreciation & Resale",
    sourceHref: "/depreciation-and-resale",
    methodVersion: "DR-M1",
    effectiveNote: "effective date not set",
    evidenceLabel: "Observed",
    evidenceTone: "observed",
    statusBadge: "DRAFT",
    definition:
      "Percentage difference between current asking price and original manufacturer list price at registration.",
    unit: "Percentage (%)",
    denominator: "Original manufacturer recommended retail price (MRRP)",
    population: "Listings matched to trim-level original list price records",
    boundary: "National market",
    period: "Calendar quarter by vehicle age cohort",
    rounding: "0.1 percentage points",
    limits:
      "Optional factory packs not captured in VIN/trim lookup may affect baseline.",
  },
  {
    id: "monthly-charging-cost",
    title: "Monthly charging cost",
    sourceSuite: "EV Adoption",
    sourceHref: "/ev-adoption",
    methodVersion: "EV-M1",
    effectiveNote: "effective date not set",
    evidenceLabel: "Modeled",
    evidenceTone: "modeled",
    statusBadge: "DRAFT",
    definition:
      "Estimated monthly electricity cost based on benchmark mileage, efficiency, and published tariff split.",
    unit: "GBP / month",
    denominator: "—",
    population:
      "Benchmark passenger EV cohorts under standard domestic/public split",
    boundary: "National tariff benchmark",
    period: "Monthly benchmark",
    rounding: "Nearest £1",
    limits:
      "Modelled assumption; individual driver tariffs and charging mix will differ.",
  },
];

function EvidenceToneIndicator({
  label,
  tone,
}: {
  label: string;
  tone: MeasureEvidenceTone;
}) {
  const dotClass =
    tone === "observed"
      ? "bg-emerald-600"
      : tone === "modeled"
        ? "bg-amber-500"
        : "border border-slate-400 bg-transparent";

  const textClass =
    tone === "observed"
      ? "text-emerald-700"
      : tone === "modeled"
        ? "text-amber-800"
        : "text-slate-600";

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${textClass}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
      />
      <span>{label}</span>
    </span>
  );
}

type MethodLibrarySectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  searchLabel?: string;
  searchPlaceholder?: string;
  measures?: MethodMeasureSpec[];
  defaultSelectedId?: string;
  className?: string;
};

export default function MethodLibrarySection({
  id = "method-library",
  eyebrow = "Library",
  title = "Method library",
  description,
  searchLabel = "Find a measure",
  searchPlaceholder = "e.g. median, share",
  measures = DEFAULT_METHOD_MEASURES,
  defaultSelectedId = "median-asking-price",
  className = "bg-white",
}: MethodLibrarySectionProps) {
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(defaultSelectedId);

  const filteredMeasures = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return measures;
    return measures.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.sourceSuite.toLowerCase().includes(q) ||
        item.methodVersion.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q),
    );
  }, [measures, query]);

  const activeMeasure = useMemo(() => {
    if (filteredMeasures.length === 0) return null;
    return (
      filteredMeasures.find((item) => item.id === selectedId) ??
      filteredMeasures[0]
    );
  }, [filteredMeasures, selectedId]);

  const specRows = useMemo(() => {
    if (!activeMeasure) return [];
    return [
      { label: "Definition", value: activeMeasure.definition },
      { label: "Unit", value: activeMeasure.unit },
      { label: "Denominator", value: activeMeasure.denominator },
      { label: "Population", value: activeMeasure.population },
      { label: "Boundary", value: activeMeasure.boundary },
      { label: "Period", value: activeMeasure.period },
      { label: "Rounding", value: activeMeasure.rounding },
      { label: "Limits", value: activeMeasure.limits },
    ];
  }, [activeMeasure]);

  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-20 ${className}`}>
      <div className={container}>
        <Reveal delay={40}>
          <SectionTitle
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Reveal>

        <Reveal delay={85}>
          <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Sidebar Card: Search & Scrollable Measure Selector (4 cols) */}
            <aside className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:p-5 lg:col-span-4">
              <div>
                <label
                  htmlFor="method-library-search"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  {searchLabel}
                </label>
                <input
                  id="method-library-search"
                  type="text"
                  placeholder={searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                />
              </div>

              <div
                role="listbox"
                aria-label="Methodology measures"
                className="mt-3 max-h-[372px] space-y-2 overflow-y-auto pr-0.5"
              >
                {filteredMeasures.length === 0 ? (
                  <p className="rounded-2xl border border-slate-200/70 bg-slate-50/60 px-4 py-6 text-center text-xs text-slate-400">
                    No matching measures found.
                  </p>
                ) : (
                  filteredMeasures.map((measure) => {
                    const isSelected = activeMeasure?.id === measure.id;
                    return (
                      <button
                        key={measure.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => setSelectedId(measure.id)}
                        className={`w-full rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                          isSelected
                            ? "border-[#0B1220] bg-slate-100/80"
                            : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                        }`}
                      >
                        <div className="text-xs font-bold text-ink">
                          {measure.title}
                        </div>
                        <div className="mt-0.5 text-[10px] font-medium text-slate-400">
                          {measure.sourceSuite} · {measure.methodVersion}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Specification Detail Card (8 cols) */}
            <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7 lg:col-span-8">
              {activeMeasure ? (
                <>
                  {/* Top Badge Row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <EvidenceToneIndicator
                      label={activeMeasure.evidenceLabel}
                      tone={activeMeasure.evidenceTone}
                    />

                    {activeMeasure.statusBadge && (
                      <span className="rounded border border-dashed border-amber-300 bg-amber-100/90 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-900 uppercase">
                        {activeMeasure.statusBadge}
                      </span>
                    )}
                  </div>

                  {/* Measure Title & Metadata Subtitle */}
                  <h3 className="mt-2 text-base font-extrabold text-ink sm:text-lg">
                    {activeMeasure.title}
                  </h3>

                  <p className="mt-1 text-[11px] text-slate-400">
                    Used on{" "}
                    {activeMeasure.sourceHref ? (
                      <a
                        href={activeMeasure.sourceHref}
                        className="underline underline-offset-2 transition-colors hover:text-ink"
                      >
                        {activeMeasure.sourceSuite}
                      </a>
                    ) : (
                      <span>{activeMeasure.sourceSuite}</span>
                    )}{" "}
                    · method version {activeMeasure.methodVersion} ·{" "}
                    {activeMeasure.effectiveNote}
                  </p>

                  {/* Key-Value Specification Rows */}
                  <dl className="mt-5 space-y-3 text-xs">
                    {specRows.map((row) => (
                      <div
                        key={row.label}
                        className="grid gap-1 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="font-medium text-slate-400 sm:col-span-2">
                          {row.label}
                        </dt>
                        <dd className="font-bold leading-relaxed text-ink sm:col-span-10">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : (
                <div className="py-12 text-center text-xs text-slate-400">
                  Select a measure on the left to inspect its methodology
                  definition and limits.
                </div>
              )}
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
