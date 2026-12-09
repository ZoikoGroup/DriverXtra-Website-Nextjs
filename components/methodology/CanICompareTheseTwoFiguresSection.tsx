"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import { ChevronDown, Scale } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type ComparableMeasureOption = {
  value: string;
  label: string;
  unit: string;
  evidenceKind: "observed" | "modeled";
  populationGroup: "listings" | "supply-demand" | "ev-cost";
};

export type ComparisonVerdictTone = "compatible" | "caution" | "incompatible";

export type ComparisonVerdict = {
  verdictLabel: string;
  tone: ComparisonVerdictTone;
  summary: string;
  checks: string[];
};

const DEFAULT_COMPARABLE_MEASURES: ComparableMeasureOption[] = [
  {
    value: "median-asking-price",
    label: "Median asking price",
    unit: "GBP",
    evidenceKind: "observed",
    populationGroup: "listings",
  },
  {
    value: "median-days-listed",
    label: "Median days listed",
    unit: "Days",
    evidenceKind: "observed",
    populationGroup: "listings",
  },
  {
    value: "active-listings-supply",
    label: "Active listings (supply)",
    unit: "Listings",
    evidenceKind: "observed",
    populationGroup: "supply-demand",
  },
  {
    value: "days-of-supply",
    label: "Days of supply",
    unit: "Days",
    evidenceKind: "observed",
    populationGroup: "supply-demand",
  },
  {
    value: "plug-in-share",
    label: "Plug-in share",
    unit: "%",
    evidenceKind: "observed",
    populationGroup: "listings",
  },
  {
    value: "change-from-list-price",
    label: "Change from list price",
    unit: "%",
    evidenceKind: "observed",
    populationGroup: "listings",
  },
  {
    value: "monthly-charging-cost",
    label: "Monthly charging cost",
    unit: "GBP / month",
    evidenceKind: "modeled",
    populationGroup: "ev-cost",
  },
];

function evaluateMeasureComparison(
  first: ComparableMeasureOption,
  second: ComparableMeasureOption,
): ComparisonVerdict {
  if (first.value === second.value) {
    return {
      verdictLabel: "Same measure across periods or regions",
      tone: "compatible",
      summary:
        "Comparing the same measure works when boundaries, periods, and sample-size thresholds match.",
      checks: [
        "Confirm both figures cover the same time period and geographic boundary.",
        "Check that neither figure is withheld or near a minimum sample-size threshold.",
      ],
    };
  }

  if (
    first.evidenceKind !== second.evidenceKind ||
    first.unit !== second.unit ||
    first.populationGroup !== second.populationGroup
  ) {
    return {
      verdictLabel: "Different units, definitions, or evidence types",
      tone: "incompatible",
      summary: `${first.label} (${first.unit}) and ${second.label} (${second.unit}) measure different things or rely on different definitions/assumptions — treat them separately rather than as a direct comparison.`,
      checks: [
        `Check units and bases: ${first.label} uses ${first.unit} whereas ${second.label} uses ${second.unit}.`,
        "Do not treat modelled estimates or ratios as interchangeable with raw counts or asking prices.",
      ],
    };
  }

  return {
    verdictLabel: "Related measures — check scope before comparing",
    tone: "caution",
    summary: `Both ${first.label} and ${second.label} share ${first.unit} and observed listing context, but each answers a distinct question.`,
    checks: [
      "Verify whether denominators, active vs. closed cohorts, and reporting windows align.",
      "Check if sample-size withholding rules apply to either slice.",
    ],
  };
}

type CanICompareTheseTwoFiguresSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  firstMeasureLabel?: string;
  secondMeasureLabel?: string;
  choosePlaceholder?: string;
  emptyStateNote?: ReactNode;
  measures?: ComparableMeasureOption[];
  imageSrc?: string;
  imageAlt?: string;
  onCompare?: (pair: {
    first: string;
    second: string;
  }) => ComparisonVerdict | void;
  className?: string;
};

export default function CanICompareTheseTwoFiguresSection({
  id = "can-i-compare-these-two-figures",
  eyebrow = "Comparisons",
  title = "Can I compare these two figures?",
  description,
  firstMeasureLabel = "First measure",
  secondMeasureLabel = "Second measure",
  choosePlaceholder = "Choose",
  emptyStateNote = "Choose two measures.",
  measures = DEFAULT_COMPARABLE_MEASURES,
  imageSrc = "/images/methodology/3.png",
  imageAlt = "Hands holding a pen over printed documents on a dark desk",
  onCompare,
  className = "bg-[#F6F8FB]",
}: CanICompareTheseTwoFiguresSectionProps) {
  const [firstMeasure, setFirstMeasure] = useState<string>("");
  const [secondMeasure, setSecondMeasure] = useState<string>("");

  const bothChosen = firstMeasure !== "" && secondMeasure !== "";

  const verdict = useMemo(() => {
    if (!bothChosen) return null;

    const custom = onCompare?.({ first: firstMeasure, second: secondMeasure });
    if (custom) return custom;

    const m1 = measures.find((m) => m.value === firstMeasure);
    const m2 = measures.find((m) => m.value === secondMeasure);
    if (!m1 || !m2) return null;

    return evaluateMeasureComparison(m1, m2);
  }, [bothChosen, firstMeasure, secondMeasure, measures, onCompare]);

  const verdictDotClass =
    verdict?.tone === "compatible"
      ? "bg-emerald-600"
      : verdict?.tone === "caution"
        ? "bg-amber-500"
        : "bg-red-600";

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
            {/* Left Selector Card (6 cols) */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-6">
              <div className="flex flex-wrap items-end gap-4">
                {/* First Measure */}
                <div className="w-full sm:w-40">
                  <label
                    htmlFor="compare-first-measure"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    {firstMeasureLabel}
                  </label>

                  <div className="relative">
                    <select
                      id="compare-first-measure"
                      value={firstMeasure}
                      onChange={(e) => setFirstMeasure(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="">{choosePlaceholder}</option>
                      {measures.map((measure) => (
                        <option key={measure.value} value={measure.value}>
                          {measure.label}
                        </option>
                      ))}
                    </select>

                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                {/* Second Measure */}
                <div className="w-full sm:w-40">
                  <label
                    htmlFor="compare-second-measure"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    {secondMeasureLabel}
                  </label>

                  <div className="relative">
                    <select
                      id="compare-second-measure"
                      value={secondMeasure}
                      onChange={(e) => setSecondMeasure(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="">{choosePlaceholder}</option>
                      {measures.map((measure) => (
                        <option key={measure.value} value={measure.value}>
                          {measure.label}
                        </option>
                      ))}
                    </select>

                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Edge-to-Edge Image + Comparison Verdict / Empty Box (6 cols) */}
            <div className="space-y-4 lg:col-span-6">
              {imageSrc && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-slate-900 p-0 m-0 shadow-xs">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-full w-full object-cover p-0 m-0"
                  />
                </div>
              )}

              {!bothChosen || !verdict ? (
                <div className="flex min-h-[112px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-5 text-center">
                  <Scale
                    aria-hidden="true"
                    className="h-4 w-4 text-slate-400 stroke-[1.75]"
                  />
                  {emptyStateNote && (
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                      {emptyStateNote}
                    </p>
                  )}
                </div>
              ) : (
                <aside className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-ink">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${verdictDotClass}`}
                      />
                      <span>{verdict.verdictLabel}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setFirstMeasure("");
                        setSecondMeasure("");
                      }}
                      className="text-[11px] font-medium text-slate-500 underline underline-offset-2 hover:text-ink"
                    >
                      Reset
                    </button>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {verdict.summary}
                  </p>

                  {verdict.checks.length > 0 && (
                    <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-500">
                      {verdict.checks.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  )}
                </aside>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
