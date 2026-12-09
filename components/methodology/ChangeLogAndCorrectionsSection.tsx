import type { ReactNode } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type MethodologyChangeLogRow = {
  id: string;
  date: string;
  product: string;
  productHref?: string;
  whatChanged: ReactNode;
};

const DEFAULT_CHANGE_LOG_ROWS: MethodologyChangeLogRow[] = [
  {
    id: "2026-10-12-regional-reports-yorkshire",
    date: "12 Oct 2026",
    product: "Regional Reports",
    productHref: "/regional-reports",
    whatChanged:
      "Correction: hybrid median for Yorkshire was £19,560; corrected to £19,650 (transcription). Method unchanged.",
  },
  {
    id: "2026-11-27-depreciation-resale-yoy",
    date: "27 Nov 2026",
    product: "Depreciation & Resale",
    productHref: "/depreciation-and-resale",
    whatChanged:
      "Added change-from-previous-year so appreciation is visible. Method version DR-M1 unchanged.",
  },
  {
    id: "2026-11-27-all-methodologies-v0-2",
    date: "27 Nov 2026",
    product: "All",
    whatChanged:
      "Methodologies page rebuilt to version 0.2 draft; definitions moved to one library.",
  },
];

type ChangeLogAndCorrectionsSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  entries?: MethodologyChangeLogRow[];
  reportIssueLabel?: string;
  reportIssueHref?: string;
  onReportIssueClick?: () => void;
  correctionPolicyLabel?: string;
  correctionPolicyHref?: string;
  className?: string;
};

export default function ChangeLogAndCorrectionsSection({
  id = "change-log-and-corrections",
  eyebrow = "Changes",
  title = "Change log and corrections",
  description,
  entries = DEFAULT_CHANGE_LOG_ROWS,
  reportIssueLabel = "Report a method issue",
  reportIssueHref = "#report-method-issue",
  onReportIssueClick,
  correctionPolicyLabel = "Correction policy",
  correctionPolicyHref = "/correction-policy",
  className = "bg-[#F6F8FB]",
}: ChangeLogAndCorrectionsSectionProps) {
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
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-600">
                  <th scope="col" className="w-[22%] py-3 pr-6 font-bold">
                    Date
                  </th>
                  <th scope="col" className="w-[26%] py-3 pr-6 font-bold">
                    Product
                  </th>
                  <th scope="col" className="w-[52%] py-3 font-bold">
                    What changed
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/80 border-b border-slate-200/80 text-xs">
                {entries.map((entry) => (
                  <tr
                    key={entry.id}
                    className="align-top transition-colors hover:bg-slate-50/50"
                  >
                    <td className="py-3.5 pr-6 font-medium text-slate-600 whitespace-nowrap">
                      {entry.date}
                    </td>

                    <td className="py-3.5 pr-6 font-medium text-slate-700">
                      {entry.productHref ? (
                        <Link
                          href={entry.productHref}
                          className="underline underline-offset-2 transition-colors hover:text-ink"
                        >
                          {entry.product}
                        </Link>
                      ) : (
                        <span>{entry.product}</span>
                      )}
                    </td>

                    <td className="py-3.5 leading-relaxed text-slate-600">
                      {entry.whatChanged}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {onReportIssueClick ? (
              <button
                type="button"
                onClick={onReportIssueClick}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[11px] font-bold text-ink shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                {reportIssueLabel}
              </button>
            ) : (
              <Link
                href={reportIssueHref}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[11px] font-bold text-ink shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                {reportIssueLabel}
              </Link>
            )}

            <Link
              href={correctionPolicyHref}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[11px] font-bold text-ink shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              {correctionPolicyLabel}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
