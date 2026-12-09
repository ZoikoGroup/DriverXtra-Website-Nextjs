import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type FigureSourceRecord = {
  id: string;
  source: string;
  publisher: string;
  version: string;
  asOf: string;
  useAllowed: string;
  withdrawn?: boolean;
};

const DEFAULT_FIGURE_SOURCES: FigureSourceRecord[] = [
  {
    id: "manufacturer-spec-sheet",
    source: "Manufacturer specification sheet",
    publisher: "Example data",
    version: "v2026.10",
    asOf: "1 Oct 2026",
    useAllowed: "UK, display with attribution",
  },
  {
    id: "wltp-type-approval",
    source: "WLTP type-approval figures",
    publisher: "Example data",
    version: "v2026.10",
    asOf: "1 Oct 2026",
    useAllowed: "UK, display with attribution",
  },
  {
    id: "driverxtra-listings",
    source: "DriverXtra listings",
    publisher: "DriverXtra",
    version: "weekly 2026-W47",
    asOf: "24 Nov 2026",
    useAllowed: "DriverXtra own data",
  },
  {
    id: "example-safety-programme",
    source: "Example Safety Programme",
    publisher: "Example data",
    version: "2026.09",
    asOf: "15 Sep 2026",
    useAllowed: "UK/EU, display with attribution",
  },
  {
    id: "driverxtra-residual-forecast",
    source: "DriverXtra residual forecast",
    publisher: "DriverXtra model v2.1",
    version: "v2.1",
    asOf: "1 Nov 2026",
    useAllowed: "DriverXtra own data",
  },
  {
    id: "manufacturer-price-and-equipment",
    source: "Manufacturer price list and equipment",
    publisher: "Example data",
    version: "v2026.10",
    asOf: "1 Oct 2026",
    useAllowed: "UK, display with attribution",
  },
];

type WhereTheFiguresComeFromSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  sources?: FigureSourceRecord[];
  staffHeading?: string;
  staffBody?: ReactNode;
  className?: string;
};

export default function WhereTheFiguresComeFromSection({
  id = "where-the-figures-come-from",
  eyebrow = "Sources",
  title = "Where the figures come from",
  description = "Catalog version VC-CAT-2026.11.28. If a source is withdrawn, its figures are removed and marked — never kept as current.",
  sources = DEFAULT_FIGURE_SOURCES,
  staffHeading = "Behind the scenes — staff only",
  staffBody = "Changes to figures are checked in a restricted console that isn't shown here. An editor can propose a change but can't approve their own; a second reviewer must approve it. Sponsors can't edit figures. Every published catalog version can be rolled back.",
  className = "bg-[#F6F8FB]",
}: WhereTheFiguresComeFromSectionProps) {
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

        {/* Sources Ledger Table */}
        <Reveal delay={85}>
          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200/80 text-[11px] font-medium text-slate-400">
                  <th scope="col" className="pb-3 pr-4 font-medium">
                    Source
                  </th>
                  <th scope="col" className="px-4 pb-3 font-medium">
                    Publisher
                  </th>
                  <th scope="col" className="px-4 pb-3 font-medium">
                    Version
                  </th>
                  <th scope="col" className="px-4 pb-3 font-medium">
                    As of
                  </th>
                  <th scope="col" className="pb-3 pl-4 font-medium">
                    Use allowed
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/70 border-b border-slate-200/80 text-xs">
                {sources.map((row) => (
                  <tr
                    key={row.id}
                    className={`transition-colors hover:bg-slate-50/40 ${
                      row.withdrawn ? "opacity-60" : ""
                    }`}
                  >
                    <td className="py-3.5 pr-4 align-top text-slate-600">
                      <span className={row.withdrawn ? "line-through" : ""}>
                        {row.source}
                      </span>
                      {row.withdrawn && (
                        <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
                          Withdrawn
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 align-top font-bold text-ink">
                      {row.publisher}
                    </td>

                    <td className="px-4 py-3.5 align-top font-bold text-ink">
                      {row.version}
                    </td>

                    <td className="px-4 py-3.5 align-top text-slate-600">
                      {row.asOf}
                    </td>

                    <td className="py-3.5 pl-4 align-top text-slate-600">
                      {row.useAllowed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Behind the Scenes Governance Callout */}
        {(staffHeading || staffBody) && (
          <Reveal delay={120}>
            <div className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:px-7">
              {staffHeading && (
                <div className="flex items-center gap-2 text-xs font-extrabold text-ink sm:text-[13px]">
                  <Lock
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-ink"
                  />
                  <span>{staffHeading}</span>
                </div>
              )}

              {staffBody && (
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {staffBody}
                </p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
