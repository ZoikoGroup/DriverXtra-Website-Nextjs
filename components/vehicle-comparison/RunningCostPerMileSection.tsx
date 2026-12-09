"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import type { ComparableVehicleVersion } from "@/components/vehicle-comparison/Choose2To4VehiclesSection";

export type VehicleCostPerMileBreakdown = {
  vehicle: ComparableVehicleVersion;
  costPerMilePence: number | null;
  costPerMileFormatted: string;
  methodSummary: string;
};

export type RunningCostScenarioInputs = {
  petrolPencePerLitre: number | null;
  dieselPencePerLitre: number | null;
  electricityPencePerKwh: number | null;
  chargingLossesPercent: number;
  phevElectricSharePercent: number | null;
};

const UK_LITRES_PER_GALLON = 4.54609;

const BASELINE_EFFICIENCY_BY_VEHICLE: Record<
  string,
  {
    mpgCombined?: number;
    milesPerKwh?: number;
    evMilesPerKwh?: number;
    petrolMpgHybrid?: number;
  }
> = {
  "2025-arden-vela-se-15-petrol-6mt-16": {
    mpgCombined: 48.7,
  },
  "2025-arden-vela-se-15-hybrid-116-auto-16": {
    mpgCombined: 57.6,
  },
  "2025-norvik-e-line-sr-58-rwd-18": {
    milesPerKwh: 3.9,
  },
  "2025-norvik-e-line-sr-58-rwd-19-style": {
    milesPerKwh: 3.7,
  },
  "2025-norvik-e-line-lr-77-awd-20": {
    milesPerKwh: 3.5,
  },
  "2025-arden-vela-gt-15-phev-auto-17": {
    evMilesPerKwh: 3.4,
    petrolMpgHybrid: 44.0,
  },
  "2024-arden-vela-se-15-petrol-6mt-16": {
    mpgCombined: 48.2,
  },
  "2024-norvik-e-line-sr-58-rwd-18": {
    milesPerKwh: 3.8,
  },
};

function computeVehicleCostPerMile(
  vehicle: ComparableVehicleVersion,
  inputs: RunningCostScenarioInputs,
): VehicleCostPerMileBreakdown {
  const eff = BASELINE_EFFICIENCY_BY_VEHICLE[vehicle.id];

  if (vehicle.powertrain === "electric") {
    const kwhRate = inputs.electricityPencePerKwh;
    const miPerKwh = eff?.milesPerKwh ?? 3.6;
    if (kwhRate === null || Number.isNaN(kwhRate)) {
      return {
        vehicle,
        costPerMilePence: null,
        costPerMileFormatted: "Enter electricity price",
        methodSummary: `Requires electricity price (p/kWh) · ${miPerKwh.toFixed(1)} mi/kWh`,
      };
    }
    const lossFactor =
      1 / Math.max(0.6, 1 - inputs.chargingLossesPercent / 100);
    const pencePerMile = (kwhRate / miPerKwh) * lossFactor;
    return {
      vehicle,
      costPerMilePence: pencePerMile,
      costPerMileFormatted: `${pencePerMile.toFixed(1)}p / mi`,
      methodSummary: `Based on ${kwhRate}p/kWh, ${miPerKwh.toFixed(1)} mi/kWh & ${inputs.chargingLossesPercent}% charging losses`,
    };
  }

  if (vehicle.powertrain === "plug-in-hybrid") {
    const elecShare = Math.min(
      100,
      Math.max(0, inputs.phevElectricSharePercent ?? 50),
    );
    const fuelShare = 100 - elecShare;
    const kwhRate = inputs.electricityPencePerKwh;
    const petrolRate = inputs.petrolPencePerLitre;
    const evMiPerKwh = eff?.evMilesPerKwh ?? 3.4;
    const petrolMpg = eff?.petrolMpgHybrid ?? 44.0;
    const lossFactor =
      1 / Math.max(0.6, 1 - inputs.chargingLossesPercent / 100);

    const elecCost =
      kwhRate !== null ? (kwhRate / evMiPerKwh) * lossFactor : null;
    const petrolCost =
      petrolRate !== null
        ? (petrolRate * UK_LITRES_PER_GALLON) / petrolMpg
        : null;

    if (elecShare > 0 && elecCost === null) {
      return {
        vehicle,
        costPerMilePence: null,
        costPerMileFormatted: "Enter electricity price",
        methodSummary: `${elecShare}% electric share requires electricity price (p/kWh)`,
      };
    }
    if (fuelShare > 0 && petrolCost === null) {
      return {
        vehicle,
        costPerMilePence: null,
        costPerMileFormatted: "Enter petrol price",
        methodSummary: `${fuelShare}% petrol share requires petrol price (p/litre)`,
      };
    }

    const blendedPence =
      ((elecCost ?? 0) * elecShare + (petrolCost ?? 0) * fuelShare) / 100;

    return {
      vehicle,
      costPerMilePence: blendedPence,
      costPerMileFormatted: `${blendedPence.toFixed(1)}p / mi`,
      methodSummary: `${elecShare}% electric (${evMiPerKwh.toFixed(1)} mi/kWh, ${inputs.chargingLossesPercent}% loss) + ${fuelShare}% petrol (${petrolMpg.toFixed(1)} mpg)`,
    };
  }

  // Combustion engine or self-charging hybrid (petrol/diesel baseline)
  const mpg = eff?.mpgCombined ?? 46.0;
  const fuelPrice = inputs.petrolPencePerLitre ?? inputs.dieselPencePerLitre;
  const fuelTypeLabel =
    inputs.petrolPencePerLitre !== null
      ? "petrol"
      : inputs.dieselPencePerLitre !== null
        ? "diesel"
        : null;

  if (fuelPrice === null || !fuelTypeLabel) {
    return {
      vehicle,
      costPerMilePence: null,
      costPerMileFormatted: "Enter fuel price",
      methodSummary: `Requires petrol or diesel price (p/litre) · ${mpg.toFixed(1)} mpg`,
    };
  }

  const pencePerMile = (fuelPrice * UK_LITRES_PER_GALLON) / mpg;
  return {
    vehicle,
    costPerMilePence: pencePerMile,
    costPerMileFormatted: `${pencePerMile.toFixed(1)}p / mi`,
    methodSummary: `Based on ${fuelPrice}p/litre ${fuelTypeLabel} & ${mpg.toFixed(1)} mpg (UK gal)`,
  };
}

type RunningCostPerMileSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  pricesHeading?: ReactNode;
  petrolLabel?: string;
  dieselLabel?: string;
  electricityLabel?: string;
  chargingLossesLabel?: string;
  chargingLossesHelp?: ReactNode;
  phevShareLabel?: string;
  phevShareHelp?: ReactNode;
  submitLabel?: string;
  footerNote?: ReactNode;
  emptySideNote?: ReactNode;
  selectedVehicles?: ComparableVehicleVersion[];
  minVehicles?: number;
  defaultChargingLosses?: number;
  onCalculate?: (
    inputs: RunningCostScenarioInputs,
    results: VehicleCostPerMileBreakdown[],
  ) => void;
  className?: string;
};

export default function RunningCostPerMileSection({
  id = "running-cost-per-mile",
  eyebrow = "Energy",
  title = "Running cost per mile — your scenario",
  description = "mpg and electric efficiency measure different things. To compare them, turn both into cost per mile using prices you enter.",
  pricesHeading = "Your prices — we don't show live fuel or energy prices.",
  petrolLabel = "Petrol, pence per litre",
  dieselLabel = "Diesel, pence per litre",
  electricityLabel = "Electricity, pence per kWh",
  chargingLossesLabel = "Charging losses, %",
  chargingLossesHelp = "Assumption, 0–40. Energy lost between the plug and the battery.",
  phevShareLabel = "Plug-in hybrid: share of miles on electricity, %",
  phevShareHelp = "Depends on how often you charge.",
  submitLabel = "Work out cost per mile",
  footerNote = "Uses official lab figures. Real-world use depends on speed, weather, load and driving style.",
  emptySideNote = "Choose at least 2 vehicles first.",
  selectedVehicles = [],
  minVehicles = 2,
  defaultChargingLosses = 10,
  onCalculate,
  className = "bg-[#F6F8FB]",
}: RunningCostPerMileSectionProps) {
  const [petrolInput, setPetrolInput] = useState<string>("");
  const [dieselInput, setDieselInput] = useState<string>("");
  const [electricityInput, setElectricityInput] = useState<string>("");
  const [chargingLossesInput, setChargingLossesInput] = useState<string>(
    String(defaultChargingLosses),
  );
  const [phevShareInput, setPhevShareInput] = useState<string>("");
  const [validationError, setValidationError] = useState<string>("");
  const [results, setResults] = useState<VehicleCostPerMileBreakdown[] | null>(
    null,
  );

  const hasEnoughVehicles = selectedVehicles.length >= minVehicles;

  const parsedInputs = useMemo<RunningCostScenarioInputs>(() => {
    const parseOptNum = (raw: string): number | null => {
      const trimmed = raw.trim();
      if (!trimmed) return null;
      const n = Number(trimmed);
      return Number.isFinite(n) ? n : null;
    };

    const rawLoss = Number(chargingLossesInput.trim());
    const clampedLoss = Number.isFinite(rawLoss)
      ? Math.min(40, Math.max(0, rawLoss))
      : defaultChargingLosses;

    const rawShare = parseOptNum(phevShareInput);
    const clampedShare =
      rawShare !== null ? Math.min(100, Math.max(0, rawShare)) : null;

    return {
      petrolPencePerLitre: parseOptNum(petrolInput),
      dieselPencePerLitre: parseOptNum(dieselInput),
      electricityPencePerKwh: parseOptNum(electricityInput),
      chargingLossesPercent: clampedLoss,
      phevElectricSharePercent: clampedShare,
    };
  }, [
    petrolInput,
    dieselInput,
    electricityInput,
    chargingLossesInput,
    phevShareInput,
    defaultChargingLosses,
  ]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      parsedInputs.petrolPencePerLitre === null &&
      parsedInputs.dieselPencePerLitre === null &&
      parsedInputs.electricityPencePerKwh === null
    ) {
      setValidationError(
        "Enter at least one fuel or electricity price to work out cost per mile.",
      );
      return;
    }

    setValidationError("");

    const computed = selectedVehicles.map((vehicle) =>
      computeVehicleCostPerMile(vehicle, parsedInputs),
    );
    setResults(computed);
    onCalculate?.(parsedInputs, computed);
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
          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Scenario Inputs Form Card (8 cols) */}
            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7"
              >
                {pricesHeading && (
                  <p className="text-[11px] leading-relaxed text-slate-400">
                    {pricesHeading}
                  </p>
                )}

                {/* Row 1: Petrol, Diesel, Electricity */}
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="scenario-petrol-price"
                      className="mb-1.5 block text-[11px] font-bold text-ink"
                    >
                      {petrolLabel}
                    </label>
                    <input
                      id="scenario-petrol-price"
                      type="number"
                      step="any"
                      min="0"
                      value={petrolInput}
                      onChange={(e) => {
                        setPetrolInput(e.target.value);
                        if (validationError) setValidationError("");
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="scenario-diesel-price"
                      className="mb-1.5 block text-[11px] font-bold text-ink"
                    >
                      {dieselLabel}
                    </label>
                    <input
                      id="scenario-diesel-price"
                      type="number"
                      step="any"
                      min="0"
                      value={dieselInput}
                      onChange={(e) => {
                        setDieselInput(e.target.value);
                        if (validationError) setValidationError("");
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="scenario-electricity-price"
                      className="mb-1.5 block text-[11px] font-bold text-ink"
                    >
                      {electricityLabel}
                    </label>
                    <input
                      id="scenario-electricity-price"
                      type="number"
                      step="any"
                      min="0"
                      value={electricityInput}
                      onChange={(e) => {
                        setElectricityInput(e.target.value);
                        if (validationError) setValidationError("");
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Row 2: Charging losses & Plug-in hybrid share */}
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="scenario-charging-losses"
                      className="mb-1.5 block text-[11px] font-bold text-ink"
                    >
                      {chargingLossesLabel}
                    </label>
                    <input
                      id="scenario-charging-losses"
                      type="number"
                      step="any"
                      min="0"
                      max="40"
                      value={chargingLossesInput}
                      onChange={(e) => setChargingLossesInput(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    />
                    {chargingLossesHelp && (
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                        {chargingLossesHelp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="scenario-phev-share"
                      className="mb-1.5 block leading-snug text-[11px] font-bold text-ink"
                    >
                      {phevShareLabel}
                    </label>
                    <input
                      id="scenario-phev-share"
                      type="number"
                      step="any"
                      min="0"
                      max="100"
                      value={phevShareInput}
                      onChange={(e) => setPhevShareInput(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    />
                    {phevShareHelp && (
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                        {phevShareHelp}
                      </p>
                    )}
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

                <button
                  type="submit"
                  className="mt-5 rounded-full bg-[#0B1220] px-5 py-2.5 text-xs font-extrabold text-white shadow-2xs transition-colors hover:bg-slate-800"
                >
                  {submitLabel}
                </button>

                {results && hasEnoughVehicles && (
                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <h3 className="text-xs font-extrabold text-ink">
                      Estimated cost per mile
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {results.map((item) => (
                        <div
                          key={item.vehicle.id}
                          className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-extrabold text-ink">
                              {item.vehicle.year} {item.vehicle.make}{" "}
                              {item.vehicle.model}
                            </span>
                            <span className="text-xs font-extrabold text-ink">
                              {item.costPerMileFormatted}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-slate-500">
                            {item.methodSummary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </form>

              {footerNote && (
                <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                  {footerNote}
                </p>
              )}
            </div>

            {/* Right Column: Empty / Status Prompt (4 cols) */}
            <div className="lg:col-span-4 lg:pt-2">
              {!hasEnoughVehicles && emptySideNote && (
                <p className="text-[11px] leading-relaxed text-slate-400">
                  {emptySideNote}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
