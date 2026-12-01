import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type CheckComparisonRow = {
  id: string;
  attribute: string;
  providerVerification: string;
  licence: string;
  insurance: string;
};

const DEFAULT_CHECK_COMPARISON_ROWS: CheckComparisonRow[] = [
  {
    id: "what-it-is",
    attribute: "What it is",
    providerVerification: "DriverXtra's checks under a published policy",
    licence: "Permission to do certain work in a place",
    insurance: "A policy that may pay for certain losses",
  },
  {
    id: "who-issues-it",
    attribute: "Who issues it",
    providerVerification: "DriverXtra, for named services",
    licence: "A government or regulator",
    insurance: "An insurer",
  },
  {
    id: "does-one-imply-the-others",
    attribute: "Does one imply the others?",
    providerVerification: "No",
    licence: "No",
    insurance: "No",
  },
];

type ApprovalLicenceAndInsuranceAreSeparateSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  providerVerificationHeading?: string;
  licenceHeading?: string;
  insuranceHeading?: string;
  rows?: CheckComparisonRow[];
  className?: string;
};

export default function ApprovalLicenceAndInsuranceAreSeparateSection({
  id = "approval-licence-and-insurance-are-separate",
  eyebrow = "Three different checks",
  title = "Approval, licence and insurance are separate",
  description,
  providerVerificationHeading = "Provider verification",
  licenceHeading = "Licence",
  insuranceHeading = "Insurance",
  rows = DEFAULT_CHECK_COMPARISON_ROWS,
  className = "bg-[#F6F8FB]",
}: ApprovalLicenceAndInsuranceAreSeparateSectionProps) {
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

        <Reveal delay={90}>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-600">
                  <th scope="col" className="w-[22%] py-3 pr-6 font-bold">
                    <span className="sr-only">Comparison attribute</span>
                  </th>
                  <th scope="col" className="w-[28%] py-3 pr-6 font-bold">
                    {providerVerificationHeading}
                  </th>
                  <th scope="col" className="w-[25%] py-3 pr-6 font-bold">
                    {licenceHeading}
                  </th>
                  <th scope="col" className="w-[25%] py-3 font-bold">
                    {insuranceHeading}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/80 border-b border-slate-200/80 text-xs">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-slate-50/50"
                  >
                    <td className="py-3.5 pr-6 font-medium text-slate-500 whitespace-nowrap">
                      {row.attribute}
                    </td>

                    <td className="py-3.5 pr-6 leading-relaxed text-slate-700">
                      {row.providerVerification}
                    </td>

                    <td className="py-3.5 pr-6 leading-relaxed text-slate-700">
                      {row.licence}
                    </td>

                    <td className="py-3.5 leading-relaxed text-slate-700">
                      {row.insurance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
