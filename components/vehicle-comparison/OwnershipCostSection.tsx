"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import type { ComparableVehicleVersion } from "@/components/vehicle-comparison/Choose2To4VehiclesSection";
import type { RunningCostScenarioInputs } from "@/components/vehicle-comparison/RunningCostPerMileSection";

export type PriceBasisOption = {
  id: string;
  label: string;
  multiplier: number;
};

export type OwnershipPeriodOption = {
  id: string;
  label: string;
  years: number;
};

export type ExcludedCostItem = {
  id: string;
  content: ReactNode;
};

export type VehicleOwnershipCostBreakdown = {
  vehicle: ComparableVehicleVersion;
  purchasePrice: number;
  residualValue: number;
  depreciationCost: number;
  energyCost: number;
  totalOwnershipCost: number;
  costPerMilePence: number;
  summaryNote: string;
};

const DEFAULT_PRICE_BASIS_OPTIONS: PriceBasisOption[] = [
  { id: "list-price-new", label: "List price (new)", multiplier: 1 },
  {
    id: "forecourt-guide-used",
    label: "Forecourt reference (used)",
    multiplier: 0.72,
  },
];

const DEFAULT_PERIOD_OPTIONS: OwnershipPeriodOption[] = [
  { id: "3-years", label: "3 years", years: 3 },
  { id: "5-years", label: "5 years", years: 5 },
  { id: "7-years", label: "7 years", years: 7 },
];

const DEFAULT_EXCLUDED_ITEMS: ExcludedCostItem[] = [
  {
    id: "insurance",
    content: (
      <>
        Insurance — depends on you; see{" "}
        <Link
          href="/insurance"
          className="underline underline-offset-2 transition-colors hover:text-ink"
        >
          Insurance
        </Link>
      </>
    ),
  },
  {
    id: "vehicle-tax",
    content: "Vehicle tax — check current rates on GOV.UK",
  },
  {
    id: "servicing-and-repairs",
    content: (
      <>
        Servicing and repairs — no verified source for these vehicles; see{" "}
        <Link
          href="/maintenance-economics"
          className="underline underline-offset-2 transition-colors hover:text-ink"
        >
          Maintenance Economics
        </Link>
      </>
    ),
  },
  {
    id: "finance-fees-delivery-incentives",
    content:
      "Finance interest, fees, delivery and incentives — offers have conditions and aren't assumed",
  },
];

const VEHICLE_OWNERSHIP_BASELINES: Record<
  string,
  {
    listPriceGbp: number;
    annualRetentionRate: number;
    basePencePerMile: number;
  }
> = {
  "2025-arden-vela-se-15-petrol-6mt-16": {
    listPriceGbp: 23450,
    annualRetentionRate: 0.88,
    basePencePerMile: 20.8,
  },
  "2025-arden-vela-se-15-hybrid-116-auto-16": {
    listPriceGbp: 25800,
    annualRetentionRate: 0.89,
    basePencePerMile: 17.6,
  },
  "2025-norvik-e-line-sr-58-rwd-18": {
    listPriceGbp: 36900,
    annualRetentionRate: 0.84,
    basePencePerMile: 7.1,
  },
  "2025-norvik-e-line-sr-58-rwd-19-style": {
    listPriceGbp: 38650,
    annualRetentionRate: 0.84,
    basePencePerMile: 7.5,
  },
  "2025-norvik-e-line-lr-77-awd-20": {
    listPriceGbp: 44200,
    annualRetentionRate: 0.85,
    basePencePerMile: 7.9,
  },
  "2025-arden-vela-gt-15-phev-auto-17": {
    listPriceGbp: 33400,
    annualRetentionRate: 0.86,
    basePencePerMile: 11.4,
  },
  "2024-arden-vela-se-15-petrol-6mt-16": {
    listPriceGbp: 22600,
    annualRetentionRate: 0.87,
    basePencePerMile: 21.0,
  },
  "2024-norvik-e-line-sr-58-rwd-18": {
    listPriceGbp: 35900,
    annualRetentionRate: 0.83,
    basePencePerMile: 7.3,
  },
};

function formatGbp(amount: number): string {
  return `£${Math.round(amount).toLocaleString("en-GB")}`;
}

function computeVehicleOwnership(
  vehicle: ComparableVehicleVersion,
  basis: PriceBasisOption,
  period: OwnershipPeriodOption,
  milesPerYear: number,
  energyInputs?: RunningCostScenarioInputs,
): VehicleOwnershipCostBreakdown {
  const baseline = VEHICLE_OWNERSHIP_BASELINES[vehicle.id] ?? {
    listPriceGbp: 28000,
    annualRetentionRate: 0.86,
    basePencePerMile: 14.5,
  };

  const purchasePrice = baseline.listPriceGbp * basis.multiplier;
  const mileageFactor = Math.max(
    0.7,
    Math.min(1.25, 1 - (milesPerYear - 8000) / 140000),
  );
  const residualValue =
    purchasePrice *
    Math.pow(baseline.annualRetentionRate * mileageFactor, period.years);
  const depreciationCost = Math.max(0, purchasePrice - residualValue);

  let effectivePencePerMile = baseline.basePencePerMile;
  if (energyInputs) {
    if (
      vehicle.powertrain === "electric" &&
      energyInputs.electricityPencePerKwh !== null
    ) {
      const lossFactor =
        1 / Math.max(0.6, 1 - energyInputs.chargingLossesPercent / 100);
      effectivePencePerMile =
        (energyInputs.electricityPencePerKwh / 3.7) * lossFactor;
    } else if (
      (vehicle.powertrain === "combustion" ||
        vehicle.powertrain === "hybrid") &&
      (energyInputs.petrolPencePerLitre !== null ||
        energyInputs.dieselPencePerLitre !== null)
    ) {
      const rate =
        energyInputs.petrolPencePerLitre ??
        energyInputs.dieselPencePerLitre ??
        0;
      effectivePencePerMile = (rate * 4.54609) / 50;
    }
  }

  const totalMiles = milesPerYear * period.years;
  const energyCost = (totalMiles * effectivePencePerMile) / 100;
  const totalOwnershipCost = depreciationCost + energyCost;

  return {
    vehicle,
    purchasePrice,
    residualValue,
    depreciationCost,
    energyCost,
    totalOwnershipCost,
    costPerMilePence: effectivePencePerMile,
    summaryNote: `${period.years}-yr at ${milesPerYear.toLocaleString("en-GB")} mi/yr · ${basis.label}`,
  };
}

type OwnershipCostSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  priceBasisLabel?: string;
  priceBasisOptions?: PriceBasisOption[];
  periodLabel?: string;
  periodOptions?: OwnershipPeriodOption[];
  milesPerYearLabel?: string;
  milesPerYearHelp?: ReactNode;
  updateButtonLabel?: string;
  emptyVehiclesNote?: ReactNode;
  notIncludedHeading?: string;
  notIncludedItems?: ExcludedCostItem[];
  selectedVehicles?: ComparableVehicleVersion[];
  minVehicles?: number;
  defaultMilesPerYear?: number;
  energyScenario?: RunningCostScenarioInputs;
  onUpdate?: (payload: {
    priceBasisId: string;
    periodId: string;
    milesPerYear: number;
    results: VehicleOwnershipCostBreakdown[];
  }) => void;
  className?: string;
};

export default function OwnershipCostSection({
  id = "ownership-cost",
  eyebrow = "Ownership",
  title = "Ownership cost — your scenario",
  description = "Purchase price, minus expected resale value, plus energy. Everything else is listed as not included.",
  priceBasisLabel = "Price basis",
  priceBasisOptions = DEFAULT_PRICE_BASIS_OPTIONS,
  periodLabel = "Period",
  periodOptions = DEFAULT_PERIOD_OPTIONS,
  milesPerYearLabel = "Miles per year",
  milesPerYearHelp = "Your assumption, 1,000–50,000.",
  updateButtonLabel = "Update",
  emptyVehiclesNote = "Choose at least 2 vehicles first.",
  notIncludedHeading = "Not included",
  notIncludedItems = DEFAULT_EXCLUDED_ITEMS,
  selectedVehicles = [],
  minVehicles = 2,
  defaultMilesPerYear = 8000,
  energyScenario,
  onUpdate,
  className = "bg-white",
}: OwnershipCostSectionProps) {
  const [selectedBasisId, setSelectedBasisId] = useState<string>(
    priceBasisOptions[0]?.id ?? "",
  );
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>(
    periodOptions[1]?.id ?? periodOptions[0]?.id ?? "",
  );
  const [milesInput, setMilesInput] = useState<string>(
    String(defaultMilesPerYear),
  );
  const [validationError, setValidationError] = useState<string>("");
  const [computedResults, setComputedResults] = useState<
    VehicleOwnershipCostBreakdown[] | null
  >(null);

  const hasEnoughVehicles = selectedVehicles.length >= minVehicles;

  const activeBasis = useMemo(() => {
    return (
      priceBasisOptions.find((b) => b.id === selectedBasisId) ??
      priceBasisOptions[0]
    );
  }, [priceBasisOptions, selectedBasisId]);

  const activePeriod = useMemo(() => {
    return (
      periodOptions.find((p) => p.id === selectedPeriodId) ?? periodOptions[0]
    );
  }, [periodOptions, selectedPeriodId]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsedMiles = Number(milesInput.trim().replaceAll(",", ""));
    if (
      !Number.isFinite(parsedMiles) ||
      parsedMiles < 1000 ||
      parsedMiles > 50000
    ) {
      setValidationError("Enter an annual mileage between 1,000 and 50,000.");
      return;
    }

    setValidationError("");

    const results = selectedVehicles.map((vehicle) =>
      computeVehicleOwnership(
        vehicle,
        activeBasis,
        activePeriod,
        parsedMiles,
        energyScenario,
      ),
    );

    setComputedResults(results);
    onUpdate?.({
      priceBasisId: activeBasis.id,
      periodId: activePeriod.id,
      milesPerYear: parsedMiles,
      results,
    });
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

        {/* Top Scenario Controls Card */}
        <Reveal delay={85}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-7 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6"
          >
            <div className="flex flex-wrap items-start gap-4">
              {/* Price Basis */}
              <div className="w-full sm:w-44">
                <label
                  htmlFor="ownership-price-basis"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  {priceBasisLabel}
                </label>
                <div className="relative">
                  <select
                    id="ownership-price-basis"
                    value={activeBasis?.id ?? ""}
                    onChange={(e) => setSelectedBasisId(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  >
                    {priceBasisOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* Period */}
              <div className="w-full sm:w-44">
                <label
                  htmlFor="ownership-period"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  {periodLabel}
                </label>
                <div className="relative">
                  <select
                    id="ownership-period"
                    value={activePeriod?.id ?? ""}
                    onChange={(e) => setSelectedPeriodId(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  >
                    {periodOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* Miles Per Year + Update CTA */}
              <div className="flex flex-wrap items-start gap-2.5">
                <div className="w-44 sm:w-52">
                  <label
                    htmlFor="ownership-miles-per-year"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    {milesPerYearLabel}
                  </label>
                  <input
                    id="ownership-miles-per-year"
                    type="number"
                    min="1000"
                    max="50000"
                    step="500"
                    value={milesInput}
                    onChange={(e) => {
                      setMilesInput(e.target.value);
                      if (validationError) setValidationError("");
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  />
                  {milesPerYearHelp && (
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                      {milesPerYearHelp}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-[22px] rounded-full bg-[#0B1220] px-5 py-2.5 text-xs font-extrabold text-white shadow-2xs transition-colors hover:bg-slate-800"
                >
                  {updateButtonLabel}
                </button>
              </div>
            </div>

            {validationError && (
              <p
                role="alert"
                className="mt-3 text-[11px] font-medium text-red-600"
              >
                {validationError}
              </p>
            )}

            {computedResults && hasEnoughVehicles && (
              <div className="mt-6 border-t border-slate-100 pt-5">
                <h3 className="text-xs font-extrabold text-ink">
                  Estimated ownership cost (purchase − resale + energy)
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {computedResults.map((item) => (
                    <div
                      key={item.vehicle.id}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-extrabold text-ink">
                          {item.vehicle.year} {item.vehicle.make}{" "}
                          {item.vehicle.model}
                        </span>
                        <span className="text-xs font-extrabold text-ink">
                          {formatGbp(item.totalOwnershipCost)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600">
                        Purchase {formatGbp(item.purchasePrice)} − Resale{" "}
                        {formatGbp(item.residualValue)} + Energy{" "}
                        {formatGbp(item.energyCost)}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {item.summaryNote}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </form>
        </Reveal>

        {/* Minimum Vehicles Status Line */}
        {!hasEnoughVehicles && emptyVehiclesNote && (
          <Reveal delay={100}>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              {emptyVehiclesNote}
            </p>
          </Reveal>
        )}

        {/* Not Included Disclosure Card */}
        <Reveal delay={120}>
          <div className="mt-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:px-7">
            <h3 className="text-xs font-extrabold text-ink sm:text-[13px]">
              {notIncludedHeading}
            </h3>

            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600">
              {notIncludedItems.map((item) => (
                <li key={item.id}>{item.content}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
