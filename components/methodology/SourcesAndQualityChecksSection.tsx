import type { ReactNode } from "react";
import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type SourceConnectionStatus = "working" | "not-connected" | "planned";

export type DataSourceQualityRow = {
  id: string;
  sourceType: string;
  usedFor: string;
  rights: string;
  statusLabel: string;
  status: SourceConnectionStatus;
};

export type QualityCheckItem = {
  id: string;
  text: string;
};

const DEFAULT_DATA_SOURCE_ROWS: DataSourceQualityRow[] = [
  {
    id: "driverxtra-listings",
    sourceType: "DriverXtra listings",
    usedFor: "Regional Reports, Supply & Demand",
    rights: "Own data — privacy review needed",
    statusLabel: "Not connected",
    status: "not-connected",
  },
  {
    id: "official-registration-statistics",
    sourceType: "Official registration statistics",
    usedFor: "EV Adoption, changes of keeper",
    rights: "Open licence to confirm",
    statusLabel: "Not connected",
    status: "not-connected",
  },
  {
    id: "valuation-and-transaction-data",
    sourceType: "Valuation and transaction data",
    usedFor: "Depreciation & Resale",
    rights: "Commercial licence needed",
    statusLabel: "Not connected",
    status: "not-connected",
  },
  {
    id: "your-inputs",
    sourceType: "Your inputs",
    usedFor: "Calculators",
    rights: "Stay in your browser tab",
    statusLabel: "Working",
    status: "working",
  },
];

const DEFAULT_QUALITY_CHECKS: QualityCheckItem[] = [
  {
    id: "before-publishing-checks",
    text: "Before publishing: completeness, units, valid denominators, matching periods and boundaries",
  },
  {
    id: "duplicates-and-outliers",
    text: "Duplicates removed; outliers handled by a stated rule, not silently",
  },
  {
    id: "small-samples-withheld",
    text: "Small samples withheld (thresholds shown on each measure)",
  },
  {
    id: "pinned-version-and-snapshot",
    text: "Each published result is pinned to its method version and source snapshot",
  },
  {
    id: "second-person-and-specialist-review",
    text: "A second person checks figures; specialists review EV, finance and safety topics",
  },
];

function SourceStatusBadge({
  label,
  status,
}: {
  label: string;
  status: SourceConnectionStatus;
}) {
  if (status === "working") {
    return (
      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (status === "planned") {
    return (
      <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
        />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-slate-400"
      />
      <span>{label}</span>
    </span>
  );
}

type SourcesAndQualityChecksSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  sources?: DataSourceQualityRow[];
  qualityChecks?: QualityCheckItem[];
  className?: string;
};

export default function SourcesAndQualityChecksSection({
  id = "sources-and-quality-checks",
  eyebrow = "Sources & quality",
  title = "Sources and quality checks",
  description,
  sources = DEFAULT_DATA_SOURCE_ROWS,
  qualityChecks = DEFAULT_QUALITY_CHECKS,
  className = "bg-white",
}: SourcesAndQualityChecksSectionProps) {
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
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Sources Table (7 cols) */}
            <div className="overflow-x-auto lg:col-span-7">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-600">
                    <th scope="col" className="w-[26%] py-3 pr-4 font-bold">
                      Source type
                    </th>
                    <th scope="col" className="w-[26%] py-3 pr-4 font-bold">
                      Used for
                    </th>
                    <th scope="col" className="w-[26%] py-3 pr-4 font-bold">
                      Rights
                    </th>
                    <th scope="col" className="w-[22%] py-3 font-bold">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200/80 border-b border-slate-200/80 text-xs">
                  {sources.map((row) => (
                    <tr
                      key={row.id}
                      className="align-top transition-colors hover:bg-slate-50/50"
                    >
                      <td className="py-3.5 pr-4 font-medium text-slate-700">
                        {row.sourceType}
                      </td>

                      <td className="py-3.5 pr-4 leading-relaxed text-slate-600">
                        {row.usedFor}
                      </td>

                      <td className="py-3.5 pr-4 leading-relaxed text-slate-600">
                        {row.rights}
                      </td>

                      <td className="py-3.5 whitespace-nowrap">
                        <SourceStatusBadge
                          label={row.statusLabel}
                          status={row.status}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right Column: Editorial & Data Quality Checks (5 cols) */}
            <ul className="space-y-3 pt-1 lg:col-span-5">
              {qualityChecks.map((check) => (
                <li
                  key={check.id}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-emerald-600"
                  />
                  <span>{check.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
