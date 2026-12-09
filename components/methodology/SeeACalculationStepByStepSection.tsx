"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type SampleSizeScenarioOption = {
  value: string;
  label: string;
  sampleCount: number;
  minimumRequired: number;
};

export type CalculationWorkedExample = {
  id: string;
  optionLabel: string;
  datasetCaption: string;
  scenarioLabel: string;
  scenarios: SampleSizeScenarioOption[];
  buildSteps: (scenario: SampleSizeScenarioOption) => ReactNode[];
  resultNote?: string;
};

const DEFAULT_MEDIAN_SCENARIOS: SampleSizeScenarioOption[] = [
  {
    value: "5-listings",
    label: "5 listings (as shown)",
    sampleCount: 5,
    minimumRequired: 50,
  },
  {
    value: "50-listings",
    label: "50 listings (meets minimum)",
    sampleCount: 50,
    minimumRequired: 50,
  },
  {
    value: "140-listings",
    label: "140 listings (above minimum)",
    sampleCount: 140,
    minimumRequired: 50,
  },
];

const DEFAULT_DAYS_OF_SUPPLY_SCENARIOS: SampleSizeScenarioOption[] = [
  {
    value: "low-removals",
    label: "300 active / 6 daily removals",
    sampleCount: 300,
    minimumRequired: 50,
  },
  {
    value: "sparse-segment",
    label: "24 active / 1 daily removal (sparse)",
    sampleCount: 24,
    minimumRequired: 50,
  },
];

const DEFAULT_PLUG_IN_SHARE_SCENARIOS: SampleSizeScenarioOption[] = [
  {
    value: "standard-cohort",
    label: "180 plug-in / 1,200 classified listings",
    sampleCount: 1200,
    minimumRequired: 50,
  },
  {
    value: "small-district",
    label: "6 plug-in / 35 classified listings",
    sampleCount: 35,
    minimumRequired: 50,
  },
];

const DEFAULT_WORKED_EXAMPLES: CalculationWorkedExample[] = [
  {
    id: "median-small-samples",
    optionLabel: "Median (and why small samples are withheld)",
    datasetCaption:
      "Asking prices (£): 11,900 · 12,450 · 12,800 · 13,100 · 14,950",
    scenarioLabel: "Pretend the sample size is",
    scenarios: DEFAULT_MEDIAN_SCENARIOS,
    buildSteps: (scenario) => {
      const meetsMin = scenario.sampleCount >= scenario.minimumRequired;
      return [
        <>
          Sort the prices: 11,900 · 12,450 ·{" "}
          <strong className="font-extrabold text-ink">12,800</strong> · 13,100 ·
          14,950
        </>,
        <>The middle value is £12,800.</>,
        meetsMin ? (
          <>
            <strong className="font-extrabold text-ink">Result:</strong> the
            sample is {scenario.sampleCount} listings — at or above the minimum
            of {scenario.minimumRequired} — so the published figure is{" "}
            <strong className="font-extrabold text-ink">£12,800</strong>{" "}
            (rounded to the nearest £10).
          </>
        ) : (
          <>
            <strong className="font-extrabold text-ink">But:</strong> the sample
            is {scenario.sampleCount} listings — under the minimum of{" "}
            {scenario.minimumRequired} — so the published figure is{" "}
            <strong className="font-extrabold text-ink">Withheld</strong>, not
            £12,800 and not zero.
          </>
        ),
      ];
    },
    resultNote: "Synthetic example for checking the method.",
  },
  {
    id: "days-of-supply-calculation",
    optionLabel: "Days of supply (inventory ÷ daily removals)",
    datasetCaption:
      "Formula: active listings ÷ trailing 30-day average daily removals",
    scenarioLabel: "Synthetic cohort",
    scenarios: DEFAULT_DAYS_OF_SUPPLY_SCENARIOS,
    buildSteps: (scenario) => {
      if (scenario.value === "sparse-segment") {
        return [
          <>Active listings in cohort: 24 vehicles.</>,
          <>Trailing 30-day average daily removals: 1.0 vehicle/day.</>,
          <>
            <strong className="font-extrabold text-ink">But:</strong> active
            sample is 24 listings — under the minimum of{" "}
            {scenario.minimumRequired} — so the published figure is{" "}
            <strong className="font-extrabold text-ink">Withheld</strong>.
          </>,
        ];
      }
      return [
        <>Active listings in cohort: 300 vehicles.</>,
        <>Trailing 30-day average daily removals: 6.0 vehicles/day.</>,
        <>
          Divide 300 ÷ 6.0 ={" "}
          <strong className="font-extrabold text-ink">50.0 days</strong> of
          supply (rounded to 1 decimal place).
        </>,
      ];
    },
    resultNote: "Synthetic example for checking the method.",
  },
  {
    id: "plug-in-share-calculation",
    optionLabel: "Plug-in share (classified denominator)",
    datasetCaption:
      "Formula: (BEV + PHEV listings) ÷ all classified listings × 100",
    scenarioLabel: "Synthetic cohort",
    scenarios: DEFAULT_PLUG_IN_SHARE_SCENARIOS,
    buildSteps: (scenario) => {
      if (scenario.value === "small-district") {
        return [
          <>
            Classified listings: 35 (unclassified powertrain listings excluded
            first).
          </>,
          <>Raw ratio: 6 ÷ 35 = 17.1%.</>,
          <>
            <strong className="font-extrabold text-ink">But:</strong> the
            classified denominator is 35 — under the minimum of{" "}
            {scenario.minimumRequired} — so the published figure is{" "}
            <strong className="font-extrabold text-ink">Withheld</strong>.
          </>,
        ];
      }
      return [
        <>
          Exclude listings with unknown powertrain; classified denominator =
          1,200.
        </>,
        <>Count BEV + PHEV listings in the same cohort = 180.</>,
        <>
          Compute (180 ÷ 1,200) × 100 ={" "}
          <strong className="font-extrabold text-ink">15.0%</strong> (rounded to
          0.1 percentage points).
        </>,
      ];
    },
    resultNote: "Synthetic example for checking the method.",
  },
];

type SeeACalculationStepByStepSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  calculationLabel?: string;
  stepsHeading?: string;
  examples?: CalculationWorkedExample[];
  defaultExampleId?: string;
  className?: string;
};

export default function SeeACalculationStepByStepSection({
  id = "see-a-calculation-step-by-step",
  eyebrow = "Worked examples",
  title = "See a calculation step by step",
  description = "Synthetic numbers, so you can check the arithmetic.",
  calculationLabel = "Calculation",
  stepsHeading = "Step by step",
  examples = DEFAULT_WORKED_EXAMPLES,
  defaultExampleId = "median-small-samples",
  className = "bg-white",
}: SeeACalculationStepByStepSectionProps) {
  const [selectedExampleId, setSelectedExampleId] =
    useState<string>(defaultExampleId);
  const [selectedScenarioValue, setSelectedScenarioValue] = useState<string>(
    DEFAULT_MEDIAN_SCENARIOS[0].value,
  );

  const activeExample = useMemo(() => {
    return examples.find((ex) => ex.id === selectedExampleId) ?? examples[0];
  }, [examples, selectedExampleId]);

  const activeScenario = useMemo(() => {
    if (!activeExample) return null;
    return (
      activeExample.scenarios.find(
        (sc) => sc.value === selectedScenarioValue,
      ) ?? activeExample.scenarios[0]
    );
  }, [activeExample, selectedScenarioValue]);

  const steps = useMemo(() => {
    if (!activeExample || !activeScenario) return [];
    return activeExample.buildSteps(activeScenario);
  }, [activeExample, activeScenario]);

  const handleExampleChange = (nextId: string) => {
    setSelectedExampleId(nextId);
    const nextExample = examples.find((ex) => ex.id === nextId);
    if (nextExample && nextExample.scenarios.length > 0) {
      setSelectedScenarioValue(nextExample.scenarios[0].value);
    }
  };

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
            {/* Left Controls Card (6 cols) */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-6">
              {/* Calculation Selector */}
              <div>
                <label
                  htmlFor="worked-example-calculation"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  {calculationLabel}
                </label>

                <div className="relative">
                  <select
                    id="worked-example-calculation"
                    value={activeExample?.id ?? ""}
                    onChange={(e) => handleExampleChange(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  >
                    {examples.map((example) => (
                      <option key={example.id} value={example.id}>
                        {example.optionLabel}
                      </option>
                    ))}
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* Dataset Caption */}
              {activeExample?.datasetCaption && (
                <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                  {activeExample.datasetCaption}
                </p>
              )}

              {/* Sample Size Scenario Selector */}
              {activeExample && activeExample.scenarios.length > 0 && (
                <div className="mt-1.5">
                  <label
                    htmlFor="worked-example-scenario"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    {activeExample.scenarioLabel}
                  </label>

                  <div className="relative">
                    <select
                      id="worked-example-scenario"
                      value={activeScenario?.value ?? ""}
                      onChange={(e) => setSelectedScenarioValue(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    >
                      {activeExample.scenarios.map((scenario) => (
                        <option key={scenario.value} value={scenario.value}>
                          {scenario.label}
                        </option>
                      ))}
                    </select>

                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
              )}
            </div>

            {/* Right Step-by-Step Result Card with Left Accent Border (6 cols) */}
            <aside className="rounded-3xl border border-slate-200/80 border-l-4 border-l-slate-300 bg-white p-6 shadow-2xs lg:col-span-6">
              <h3 className="text-xs font-extrabold text-ink sm:text-sm">
                {stepsHeading}
              </h3>

              <ol className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-700">
                {steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="shrink-0 font-medium text-slate-500">
                      {index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              {activeExample?.resultNote && (
                <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                  {activeExample.resultNote}
                </p>
              )}
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
