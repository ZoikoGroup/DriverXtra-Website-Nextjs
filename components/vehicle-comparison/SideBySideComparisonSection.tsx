"use client";

import { useMemo, type ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import type { ComparableVehicleVersion } from "@/components/vehicle-comparison/Choose2To4VehiclesSection";

export type EvidenceTagKind = "observed" | "modeled";

export type VehicleComparisonMetricCell = {
  value: string;
  evidence: EvidenceTagKind;
  sourceNote: string;
};

export type VehicleComparisonRow = {
  id: string;
  label: string;
  valuesByVehicleId: Record<string, VehicleComparisonMetricCell>;
};

const SAMPLE_METRICS_BY_VEHICLE_ID: Record<
  string,
  Record<string, VehicleComparisonMetricCell>
> = {
  "2025-arden-vela-se-15-petrol-6mt-16": {
    "wltp-combined": {
      value: "48.7 mpg (UK)",
      evidence: "observed",
      sourceNote: "WLTP combined test · Type-approval snapshot",
    },
    powertrain: {
      value: "1.5L petrol · 100 PS · 6-speed MT",
      evidence: "observed",
      sourceNote: "Manufacturer specification sheet · 16-inch wheels",
    },
    "annual-running-estimate": {
      value: "£1,490 / yr",
      evidence: "modeled",
      sourceNote: "Modeled at 8,000 mi/yr · Reference fuel price",
    },
  },
  "2025-arden-vela-se-15-hybrid-116-auto-16": {
    "wltp-combined": {
      value: "57.6 mpg (UK)",
      evidence: "observed",
      sourceNote: "WLTP combined test · Type-approval snapshot",
    },
    powertrain: {
      value: "1.5L self-charging hybrid · 116 PS · Auto",
      evidence: "observed",
      sourceNote: "Manufacturer specification sheet · 16-inch wheels",
    },
    "annual-running-estimate": {
      value: "£1,260 / yr",
      evidence: "modeled",
      sourceNote: "Modeled at 8,000 mi/yr · Reference fuel price",
    },
  },
  "2025-norvik-e-line-sr-58-rwd-18": {
    "wltp-combined": {
      value: "3.9 mi/kWh (266 mi WLTP)",
      evidence: "observed",
      sourceNote: "WLTP combined test · 58 kWh usable · 18-inch wheels",
    },
    powertrain: {
      value: "Single motor RWD · 58 kWh battery",
      evidence: "observed",
      sourceNote: "Manufacturer specification sheet · 18-inch wheels",
    },
    "annual-running-estimate": {
      value: "£620 / yr",
      evidence: "modeled",
      sourceNote: "Modeled at 8,000 mi/yr · Blended home/public tariff",
    },
  },
  "2025-norvik-e-line-sr-58-rwd-19-style": {
    "wltp-combined": {
      value: "3.7 mi/kWh (251 mi WLTP)",
      evidence: "observed",
      sourceNote: "WLTP combined test · 58 kWh usable · 19-inch wheels",
    },
    powertrain: {
      value: "Single motor RWD · 58 kWh battery (Style pack)",
      evidence: "observed",
      sourceNote: "Manufacturer specification sheet · 19-inch wheels",
    },
    "annual-running-estimate": {
      value: "£655 / yr",
      evidence: "modeled",
      sourceNote: "Modeled at 8,000 mi/yr · Blended home/public tariff",
    },
  },
  "2025-norvik-e-line-lr-77-awd-20": {
    "wltp-combined": {
      value: "3.5 mi/kWh (318 mi WLTP)",
      evidence: "observed",
      sourceNote: "WLTP combined test · 77 kWh usable · 20-inch wheels",
    },
    powertrain: {
      value: "Dual motor AWD · 77 kWh battery",
      evidence: "observed",
      sourceNote: "Manufacturer specification sheet · 20-inch wheels",
    },
    "annual-running-estimate": {
      value: "£690 / yr",
      evidence: "modeled",
      sourceNote: "Modeled at 8,000 mi/yr · Blended home/public tariff",
    },
  },
  "2025-arden-vela-gt-15-phev-auto-17": {
    "wltp-combined": {
      value: "217 mpg (WLTP weighted) · 41 mi EV",
      evidence: "observed",
      sourceNote: "WLTP test cycle · 17-inch wheels",
    },
    powertrain: {
      value: "1.5L plug-in hybrid · 180 PS · Auto",
      evidence: "observed",
      sourceNote: "Manufacturer specification sheet · 17-inch wheels",
    },
    "annual-running-estimate": {
      value: "£840 / yr",
      evidence: "modeled",
      sourceNote: "Modeled at 8,000 mi/yr · Stated charging share assumption",
    },
  },
  "2024-arden-vela-se-15-petrol-6mt-16": {
    "wltp-combined": {
      value: "48.2 mpg (UK)",
      evidence: "observed",
      sourceNote: "WLTP combined test · MY2024 snapshot",
    },
    powertrain: {
      value: "1.5L petrol · 100 PS · 6-speed MT",
      evidence: "observed",
      sourceNote: "Manufacturer specification sheet · 16-inch wheels",
    },
    "annual-running-estimate": {
      value: "£1,505 / yr",
      evidence: "modeled",
      sourceNote: "Modeled at 8,000 mi/yr · Reference fuel price",
    },
  },
  "2024-norvik-e-line-sr-58-rwd-18": {
    "wltp-combined": {
      value: "3.8 mi/kWh (260 mi WLTP)",
      evidence: "observed",
      sourceNote: "WLTP combined test · MY2024 snapshot",
    },
    powertrain: {
      value: "Single motor RWD · 58 kWh battery",
      evidence: "observed",
      sourceNote: "Manufacturer specification sheet · 18-inch wheels",
    },
    "annual-running-estimate": {
      value: "£635 / yr",
      evidence: "modeled",
      sourceNote: "Modeled at 8,000 mi/yr · Blended home/public tariff",
    },
  },
};

function buildDefaultRows(
  vehicles: ComparableVehicleVersion[],
): VehicleComparisonRow[] {
  const metricDefs = [
    { id: "wltp-combined", label: "Efficiency / WLTP" },
    { id: "powertrain", label: "Specification & powertrain" },
    { id: "annual-running-estimate", label: "Estimated annual running cost" },
  ];

  return metricDefs.map((metric) => {
    const valuesByVehicleId: Record<string, VehicleComparisonMetricCell> = {};

    for (const v of vehicles) {
      const custom = SAMPLE_METRICS_BY_VEHICLE_ID[v.id]?.[metric.id];
      if (custom) {
        valuesByVehicleId[v.id] = custom;
      } else {
        valuesByVehicleId[v.id] = {
          value: "Synthetic reference figure",
          evidence:
            metric.id === "annual-running-estimate" ? "modeled" : "observed",
          sourceNote: `${v.year} ${v.make} ${v.model} · Draft comparison entry`,
        };
      }
    }

    return {
      id: metric.id,
      label: metric.label,
      valuesByVehicleId,
    };
  });
}

function EvidenceBadge({ kind }: { kind: EvidenceTagKind }) {
  if (kind === "observed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-600"
        />
        <span>Observed</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-900">
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500"
      />
      <span>Modeled</span>
    </span>
  );
}

type SideBySideComparisonSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  selectedVehicles?: ComparableVehicleVersion[];
  rows?: VehicleComparisonRow[];
  minVehicles?: number;
  emptyHeading?: string;
  emptySubtext?: string;
  emptyCtaLabel?: string;
  chooseVehiclesHref?: string;
  onChooseVehiclesClick?: () => void;
  className?: string;
};

export default function SideBySideComparisonSection({
  id = "side-by-side",
  eyebrow = "Step 2",
  title = "Side by side",
  description = "Columns stay in the order you chose. We don't pick a winner.",
  selectedVehicles = [],
  rows,
  minVehicles = 2,
  emptyHeading = "Choose at least 2 vehicles",
  emptySubtext = "Your comparison is empty.",
  emptyCtaLabel = "Choose vehicles",
  chooseVehiclesHref = "#choose-2-to-4-vehicles",
  onChooseVehiclesClick,
  className = "bg-white",
}: SideBySideComparisonSectionProps) {
  const hasEnoughVehicles = selectedVehicles.length >= minVehicles;

  const computedRows = useMemo(() => {
    if (rows && rows.length > 0) return rows;
    return buildDefaultRows(selectedVehicles);
  }, [rows, selectedVehicles]);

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
          {!hasEnoughVehicles ? (
            <div className="mt-7 flex min-h-[168px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200/90 bg-slate-50/60 px-6 py-10 text-center">
              <h3 className="text-xs font-extrabold text-slate-600 sm:text-[13px]">
                {emptyHeading}
              </h3>

              {emptySubtext && (
                <p className="mt-1 text-xs text-slate-400">{emptySubtext}</p>
              )}

              {onChooseVehiclesClick ? (
                <button
                  type="button"
                  onClick={onChooseVehiclesClick}
                  className="mt-4 rounded-full bg-[#F5B400] px-5 py-2 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400]"
                >
                  {emptyCtaLabel}
                </button>
              ) : (
                <a
                  href={chooseVehiclesHref}
                  className="mt-4 rounded-full bg-[#F5B400] px-5 py-2 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400]"
                >
                  {emptyCtaLabel}
                </a>
              )}
            </div>
          ) : (
            <div className="mt-7 overflow-x-auto rounded-3xl border border-slate-200/80 bg-white shadow-2xs">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/50">
                    <th
                      scope="col"
                      className="w-44 px-5 py-4 text-[11px] font-bold text-slate-500"
                    >
                      Figure
                    </th>
                    {selectedVehicles.map((vehicle) => (
                      <th
                        key={vehicle.id}
                        scope="col"
                        className="px-5 py-4 align-top"
                      >
                        <div className="text-xs font-extrabold text-ink">
                          {vehicle.year} {vehicle.make} {vehicle.model}
                        </div>
                        <div className="mt-0.5 text-[11px] font-normal leading-snug text-slate-500">
                          {vehicle.trimSpec}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200/80 text-xs">
                  {computedRows.map((row) => (
                    <tr key={row.id} className="align-top">
                      <th
                        scope="row"
                        className="px-5 py-4 text-[11px] font-bold text-slate-600"
                      >
                        {row.label}
                      </th>
                      {selectedVehicles.map((vehicle) => {
                        const cell = row.valuesByVehicleId[vehicle.id];
                        return (
                          <td key={vehicle.id} className="px-5 py-4">
                            {cell ? (
                              <div>
                                <div className="font-bold text-ink">
                                  {cell.value}
                                </div>
                                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                                  <EvidenceBadge kind={cell.evidence} />
                                  <span className="text-[11px] text-slate-400">
                                    {cell.sourceNote}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <span className="text-slate-400">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
