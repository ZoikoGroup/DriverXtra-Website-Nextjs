"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ChevronDown, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type PowertrainFilterKey =
  | "all"
  | "combustion"
  | "hybrid"
  | "plug-in-hybrid"
  | "electric";

export type SpecificPowertrainKey = Exclude<PowertrainFilterKey, "all">;

export type ComparisonMarketOption = {
  id: string;
  label: string;
};

export type ComparisonUnitOption = {
  id: string;
  label: string;
};

export type ComparableVehicleVersion = {
  id: string;
  year: number;
  make: string;
  model: string;
  trimSpec: string;
  powertrain: SpecificPowertrainKey;
  powertrainLabel: string;
  marketId?: string;
};

const DEFAULT_MARKETS: ComparisonMarketOption[] = [
  { id: "uk-wltp-gbp", label: "United Kingdom — WLTP, £" },
  { id: "eu-wltp-eur", label: "European Union — WLTP, €" },
];

const DEFAULT_UNITS: ComparisonUnitOption[] = [
  { id: "miles-mpg-uk", label: "Miles, mpg (UK gallon)" },
  { id: "km-l-100km", label: "Kilometres, L/100km or kWh/100km" },
];

const POWERTRAIN_FILTERS: { key: SpecificPowertrainKey; label: string }[] = [
  { key: "combustion", label: "Combustion engine" },
  { key: "hybrid", label: "Hybrid (self-charging)" },
  { key: "plug-in-hybrid", label: "Plug-in hybrid" },
  { key: "electric", label: "Electric" },
];

const DEFAULT_VEHICLE_VERSIONS: ComparableVehicleVersion[] = [
  {
    id: "2025-arden-vela-se-15-petrol-6mt-16",
    year: 2025,
    make: "Arden",
    model: "Vela",
    trimSpec: "SE 1.5 petrol 100 PS, 6-speed manual · 16-inch wheels",
    powertrain: "combustion",
    powertrainLabel: "Combustion engine",
  },
  {
    id: "2025-arden-vela-se-15-hybrid-116-auto-16",
    year: 2025,
    make: "Arden",
    model: "Vela",
    trimSpec: "SE 1.5 Hybrid 116 PS, automatic · 16-inch wheels",
    powertrain: "hybrid",
    powertrainLabel: "Hybrid (self-charging)",
  },
  {
    id: "2025-norvik-e-line-sr-58-rwd-18",
    year: 2025,
    make: "Norvik",
    model: "E-Line",
    trimSpec: "Standard Range 58 kWh, rear-wheel drive · 18-inch wheels",
    powertrain: "electric",
    powertrainLabel: "Electric",
  },
  {
    id: "2025-norvik-e-line-sr-58-rwd-19-style",
    year: 2025,
    make: "Norvik",
    model: "E-Line",
    trimSpec:
      "Standard Range 58 kWh, rear-wheel drive · 19-inch wheels (Style pack)",
    powertrain: "electric",
    powertrainLabel: "Electric",
  },
  {
    id: "2025-norvik-e-line-lr-77-awd-20",
    year: 2025,
    make: "Norvik",
    model: "E-Line",
    trimSpec: "Long Range 77 kWh, all-wheel drive · 20-inch wheels",
    powertrain: "electric",
    powertrainLabel: "Electric",
  },
  {
    id: "2025-arden-vela-gt-15-phev-auto-17",
    year: 2025,
    make: "Arden",
    model: "Vela",
    trimSpec: "GT 1.5 Plug-in Hybrid 180 PS, automatic · 17-inch wheels",
    powertrain: "plug-in-hybrid",
    powertrainLabel: "Plug-in hybrid",
  },
  {
    id: "2024-arden-vela-se-15-petrol-6mt-16",
    year: 2024,
    make: "Arden",
    model: "Vela",
    trimSpec: "SE 1.5 petrol 100 PS, 6-speed manual · 16-inch wheels",
    powertrain: "combustion",
    powertrainLabel: "Combustion engine",
  },
  {
    id: "2024-norvik-e-line-sr-58-rwd-18",
    year: 2024,
    make: "Norvik",
    model: "E-Line",
    trimSpec: "Standard Range 58 kWh, rear-wheel drive · 18-inch wheels",
    powertrain: "electric",
    powertrainLabel: "Electric",
  },
];

type Choose2To4VehiclesSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  markets?: ComparisonMarketOption[];
  units?: ComparisonUnitOption[];
  vehicles?: ComparableVehicleVersion[];
  maxSlots?: number;
  minSlotsToCompare?: number;
  onCompare?: (payload: {
    marketId: string;
    unitId: string;
    selectedVehicles: ComparableVehicleVersion[];
  }) => void;
  className?: string;
};

export default function Choose2To4VehiclesSection({
  id = "choose-2-to-4-vehicles",
  eyebrow = "Step 1",
  title = "Choose 2 to 4 vehicles",
  description = "Pick an exact version — year, trim, powertrain and wheels can change the figures.",
  markets = DEFAULT_MARKETS,
  units = DEFAULT_UNITS,
  vehicles = DEFAULT_VEHICLE_VERSIONS,
  maxSlots = 4,
  minSlotsToCompare = 2,
  onCompare,
  className = "bg-[#F6F8FB]",
}: Choose2To4VehiclesSectionProps) {
  const [selectedMarketId, setSelectedMarketId] = useState<string>(
    markets[0]?.id ?? "",
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    units[0]?.id ?? "",
  );

  // Left card ("Find a vehicle") state
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activePowertrain, setActivePowertrain] =
    useState<PowertrainFilterKey>("all");

  // Right card ("Or choose step by step") state
  const [stepMake, setStepMake] = useState<string>("");
  const [stepModel, setStepModel] = useState<string>("");
  const [stepYear, setStepYear] = useState<string>("");
  const [stepVersionId, setStepVersionId] = useState<string>("");

  // Selected comparison slots (up to maxSlots)
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const makeOptions = useMemo(() => {
    return Array.from(new Set(vehicles.map((v) => v.make)));
  }, [vehicles]);

  const modelOptions = useMemo(() => {
    const pool = stepMake
      ? vehicles.filter((v) => v.make === stepMake)
      : vehicles;
    return Array.from(new Set(pool.map((v) => v.model)));
  }, [vehicles, stepMake]);

  const yearOptions = useMemo(() => {
    const pool = vehicles.filter((v) => {
      if (stepMake && v.make !== stepMake) return false;
      if (stepModel && v.model !== stepModel) return false;
      return true;
    });
    return Array.from(new Set(pool.map((v) => v.year))).sort((a, b) => b - a);
  }, [vehicles, stepMake, stepModel]);

  const stepVersionOptions = useMemo(() => {
    return vehicles.filter((v) => {
      if (stepMake && v.make !== stepMake) return false;
      if (stepModel && v.model !== stepModel) return false;
      if (stepYear && String(v.year) !== stepYear) return false;
      return true;
    });
  }, [vehicles, stepMake, stepModel, stepYear]);

  const filteredVersions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vehicles.filter((item) => {
      if (activePowertrain !== "all" && item.powertrain !== activePowertrain) {
        return false;
      }
      if (!q) return true;
      const haystack =
        `${item.year} ${item.make} ${item.model} ${item.trimSpec} ${item.powertrainLabel}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [vehicles, searchQuery, activePowertrain]);

  const selectedVehicles = useMemo(() => {
    return selectedIds
      .map((vid) => vehicles.find((v) => v.id === vid))
      .filter((v): v is ComparableVehicleVersion => Boolean(v));
  }, [selectedIds, vehicles]);

  const canCompare = selectedVehicles.length >= minSlotsToCompare;

  const handleTogglePowertrain = (key: SpecificPowertrainKey) => {
    setActivePowertrain((prev) => (prev === key ? "all" : key));
  };

  const handleAddVehicle = (vehicleId: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(vehicleId)) return prev;
      if (prev.length >= maxSlots) return prev;
      return [...prev, vehicleId];
    });
  };

  const handleRemoveVehicle = (vehicleId: string) => {
    setSelectedIds((prev) => prev.filter((idItem) => idItem !== vehicleId));
  };

  const handleClearAll = () => {
    setSelectedIds([]);
  };

  const handleStepVersionChange = (nextVersionId: string) => {
    setStepVersionId(nextVersionId);
    if (!nextVersionId) return;
    handleAddVehicle(nextVersionId);
  };

  const handleCompareClick = () => {
    if (!canCompare) return;
    onCompare?.({
      marketId: selectedMarketId,
      unitId: selectedUnitId,
      selectedVehicles,
    });
  };

  const slots = Array.from({ length: maxSlots }, (_, idx) => ({
    slotIndex: idx,
    vehicle: selectedVehicles[idx] ?? null,
  }));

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

        {/* Top Bar: Market & Units Selectors */}
        <Reveal delay={70}>
          <div className="mt-7 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:px-6">
            <div className="flex flex-wrap items-end gap-4">
              <div className="w-full sm:w-52">
                <label
                  htmlFor="comparison-market"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  Market
                </label>
                <div className="relative">
                  <select
                    id="comparison-market"
                    value={selectedMarketId}
                    onChange={(e) => setSelectedMarketId(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium leading-snug text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  >
                    {markets.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              <div className="w-full sm:w-52">
                <label
                  htmlFor="comparison-units"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  Units
                </label>
                <div className="relative">
                  <select
                    id="comparison-units"
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium leading-snug text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  >
                    {units.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Middle Two-Column Selector Grid */}
        <Reveal delay={100}>
          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-start">
            {/* Left Card: Find a vehicle (6 cols) */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-6">
              <h3 className="text-xs font-extrabold text-ink sm:text-[13px]">
                Find a vehicle
              </h3>

              <div className="mt-3.5">
                <label
                  htmlFor="vehicle-search-input"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  Search make or model
                </label>
                <input
                  id="vehicle-search-input"
                  type="text"
                  placeholder="e.g. Vela or electric"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                />
              </div>

              {/* Powertrain Filter Pills */}
              <div className="mt-3.5">
                <span className="mb-2 block text-[11px] font-bold text-ink">
                  Powertrain
                </span>
                <div className="flex flex-wrap gap-2">
                  {POWERTRAIN_FILTERS.map((filter) => {
                    const isActive = activePowertrain === filter.key;
                    return (
                      <button
                        key={filter.key}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleTogglePowertrain(filter.key)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-bold transition-colors ${
                          isActive
                            ? "border-[#0B1220] bg-[#0B1220] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Version Count */}
              <p className="mt-4 text-[11px] font-medium text-slate-500">
                {filteredVersions.length}{" "}
                {filteredVersions.length === 1 ? "version" : "versions"}
              </p>

              {/* Version List */}
              <div className="mt-2.5 max-h-[372px] space-y-2.5 overflow-y-auto pr-0.5">
                {filteredVersions.length === 0 ? (
                  <p className="rounded-2xl border border-slate-200/70 bg-slate-50/60 px-4 py-6 text-center text-xs text-slate-400">
                    No matching vehicle versions found.
                  </p>
                ) : (
                  filteredVersions.map((item) => {
                    const isAdded = selectedIds.includes(item.id);
                    const isFull = !isAdded && selectedIds.length >= maxSlots;

                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-ink">
                            {item.year} {item.make} {item.model}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                            {item.trimSpec}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={isAdded || isFull}
                          onClick={() => handleAddVehicle(item.id)}
                          className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-colors ${
                            isAdded
                              ? "bg-slate-100 text-slate-500"
                              : isFull
                                ? "cursor-not-allowed bg-slate-100 text-slate-400"
                                : "bg-[#0B1220] text-white hover:bg-slate-800"
                          }`}
                        >
                          {isAdded ? "Added" : "Add"}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Card: Or choose step by step (6 cols) */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-6">
              <h3 className="text-xs font-extrabold text-ink sm:text-[13px]">
                Or choose step by step
              </h3>

              <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
                {/* Make */}
                <div>
                  <label
                    htmlFor="step-select-make"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    Make
                  </label>
                  <div className="relative">
                    <select
                      id="step-select-make"
                      value={stepMake}
                      onChange={(e) => {
                        setStepMake(e.target.value);
                        setStepModel("");
                        setStepYear("");
                        setStepVersionId("");
                      }}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="">Choose make</option>
                      {makeOptions.map((mk) => (
                        <option key={mk} value={mk}>
                          {mk}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                {/* Model */}
                <div>
                  <label
                    htmlFor="step-select-model"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    Model
                  </label>
                  <div className="relative">
                    <select
                      id="step-select-model"
                      value={stepModel}
                      onChange={(e) => {
                        setStepModel(e.target.value);
                        setStepYear("");
                        setStepVersionId("");
                      }}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="">Choose model</option>
                      {modelOptions.map((mdl) => (
                        <option key={mdl} value={mdl}>
                          {mdl}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                {/* Model Year */}
                <div>
                  <label
                    htmlFor="step-select-year"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    Model year
                  </label>
                  <div className="relative">
                    <select
                      id="step-select-year"
                      value={stepYear}
                      onChange={(e) => {
                        setStepYear(e.target.value);
                        setStepVersionId("");
                      }}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="">Choose year</option>
                      {yearOptions.map((yr) => (
                        <option key={yr} value={String(yr)}>
                          {yr}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                {/* Version */}
                <div>
                  <label
                    htmlFor="step-select-version"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    Version
                  </label>
                  <div className="relative">
                    <select
                      id="step-select-version"
                      value={stepVersionId}
                      onChange={(e) => handleStepVersionChange(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="">Choose version</option>
                      {stepVersionOptions.map((ver) => (
                        <option key={ver.id} value={ver.id}>
                          {ver.trimSpec}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                Choose every step — we don&apos;t fill in a version for you.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom Tray: Your comparison (4 Slots + Compare / Clear all) */}
        <Reveal delay={130}>
          <div className="mt-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xs font-extrabold text-ink sm:text-[13px]">
                Your comparison
              </h3>
              <span className="text-[11px] font-medium text-slate-400">
                {selectedVehicles.length} of {maxSlots} chosen
              </span>
            </div>

            <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {slots.map(({ slotIndex, vehicle }) =>
                vehicle ? (
                  <div
                    key={slotIndex}
                    className="flex items-start justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-extrabold text-ink">
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </div>
                      <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                        {vehicle.trimSpec}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                      onClick={() => handleRemoveVehicle(vehicle.id)}
                      className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-ink"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <div
                    key={slotIndex}
                    className="flex min-h-[72px] items-center justify-center rounded-2xl border border-dashed border-slate-200/90 bg-slate-50/40 px-4 py-3 text-center text-[11px] font-medium text-slate-400"
                  >
                    Empty slot {slotIndex + 1}
                  </div>
                ),
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={!canCompare}
                onClick={handleCompareClick}
                className={`rounded-full px-5 py-2 text-xs font-extrabold transition-colors ${
                  canCompare
                    ? "bg-[#F5B400] text-ink shadow-2xs hover:bg-[#e0a400]"
                    : "cursor-not-allowed bg-[#F5B400]/45 text-ink/55"
                }`}
              >
                Compare
              </button>

              <button
                type="button"
                onClick={handleClearAll}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-ink shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                Clear all
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
