import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type LifecycleStageItem = {
  id: string;
  stepNumber: number | string;
  title: string;
  description: string;
};

export type PolicyVersionHistoryRow = {
  id: string;
  version: string;
  status: string;
  date: string;
  whatChanged: string;
};

const DEFAULT_LIFECYCLE_STAGES: LifecycleStageItem[] = [
  {
    id: "brief",
    stepNumber: 1,
    title: "Brief",
    description: "Advertiser submits copy and evidence",
  },
  {
    id: "review",
    stepNumber: 2,
    title: "Review",
    description: "Checked by someone who didn't submit it",
  },
  {
    id: "scheduled",
    stepNumber: 3,
    title: "Scheduled",
    description: "Fixed start and end dates",
  },
  {
    id: "live",
    stepNumber: 4,
    title: "Live",
    description: "Labelled everywhere, including shares and embeds",
  },
  {
    id: "ended",
    stepNumber: 5,
    title: "Ended",
    description: "Removed, or kept with its label",
  },
];

const DEFAULT_VERSION_HISTORY: PolicyVersionHistoryRow[] = [
  {
    id: "v0-2",
    version: "0.2",
    status: "Draft",
    date: "27 Nov 2026",
    whatChanged:
      "Added gifted products and sponsored events; labels must survive shares and embeds.",
  },
  {
    id: "v0-1",
    version: "0.1",
    status: "Draft",
    date: "6 Nov 2026",
    whatChanged: "First draft.",
  },
];

type FromBriefToRemovalSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  stages?: LifecycleStageItem[];
  footnote?: ReactNode;
  historyHeading?: string;
  versions?: PolicyVersionHistoryRow[];
  className?: string;
};

export default function FromBriefToRemovalSection({
  id = "from-brief-to-removal",
  eyebrow = "Lifecycle",
  title = "From brief to removal",
  description,
  stages = DEFAULT_LIFECYCLE_STAGES,
  footnote = "If review, disclosure or accessibility checks are missing, it isn't published.",
  historyHeading = "Version history",
  versions = DEFAULT_VERSION_HISTORY,
  className = "bg-white",
}: FromBriefToRemovalSectionProps) {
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

        {/* 5-Stage Horizontal Lifecycle Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {stages.map((stage, index) => (
            <Reveal key={stage.id} delay={index * 45}>
              <article className="flex h-full flex-col justify-start rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-xs">
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0B1220] text-[11px] font-bold text-[#F5B400]"
                >
                  {stage.stepNumber}
                </span>

                <h3 className="mt-4 text-xs font-extrabold text-ink sm:text-[13px]">
                  {stage.title}
                </h3>

                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  {stage.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {footnote && (
          <Reveal delay={120}>
            <p className="mt-3.5 text-[11px] leading-relaxed text-slate-400">
              {footnote}
            </p>
          </Reveal>
        )}

        {/* Version History Table */}
        {versions.length > 0 && (
          <Reveal delay={150}>
            <div className="mt-7">
              <h3 className="text-xs font-extrabold text-ink sm:text-sm">
                {historyHeading}
              </h3>

              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-600">
                      <th scope="col" className="w-[24%] py-3 pr-6 font-bold">
                        Version
                      </th>
                      <th scope="col" className="w-[24%] py-3 pr-6 font-bold">
                        Status
                      </th>
                      <th scope="col" className="w-[26%] py-3 pr-6 font-bold">
                        Date
                      </th>
                      <th scope="col" className="w-[26%] py-3 font-bold">
                        What changed
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200/80 border-b border-slate-200/80 text-xs">
                    {versions.map((row) => (
                      <tr
                        key={row.id}
                        className="align-top transition-colors hover:bg-slate-50/50"
                      >
                        <td className="py-3.5 pr-6 font-medium text-slate-700 whitespace-nowrap">
                          {row.version}
                        </td>

                        <td className="py-3.5 pr-6 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                            <span
                              aria-hidden="true"
                              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-slate-400"
                            />
                            <span>{row.status}</span>
                          </span>
                        </td>

                        <td className="py-3.5 pr-6 text-slate-600 whitespace-nowrap">
                          {row.date}
                        </td>

                        <td className="py-3.5 leading-relaxed text-slate-600">
                          {row.whatChanged}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
