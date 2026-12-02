import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type ReviewLabelMeaningRow = {
  id: string;
  label: string;
  means: string;
  doesntMean: string;
};

const DEFAULT_REVIEW_LABEL_ROWS: ReviewLabelMeaningRow[] = [
  {
    id: "verified-transaction",
    label: "Verified transaction",
    means:
      "An approved source confirms the reviewer had this service from this provider.",
    doesntMean:
      "That the review is accurate, or that the provider is qualified.",
  },
  {
    id: "published",
    label: "Published",
    means: "The review met objective publication rules.",
    doesntMean: "That DriverXtra or the provider agrees with it.",
  },
  {
    id: "under-review",
    label: "Under review",
    means: "It's waiting for a policy or safety check.",
    doesntMean: "That it was rejected for being negative.",
  },
  {
    id: "provider-response",
    label: "Provider response",
    means: "A reply written by the provider.",
    doesntMean: "That the reviewer accepts it.",
  },
  {
    id: "average-rating",
    label: "Average rating",
    means: "The average of published, verified reviews in the period shown.",
    doesntMean: "Every job or every customer.",
  },
  {
    id: "removed",
    label: "Removed",
    means: "Taken down for a documented policy or legal reason.",
    doesntMean: "That it was removed for being critical.",
  },
];

type WhatEachLabelMeansSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  rows?: ReviewLabelMeaningRow[];
  className?: string;
};

export default function WhatEachLabelMeansSection({
  id = "what-each-label-means",
  eyebrow = "Labels",
  title = "What each label means — and doesn't",
  description,
  rows = DEFAULT_REVIEW_LABEL_ROWS,
  className = "bg-white",
}: WhatEachLabelMeansSectionProps) {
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
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-600">
                  <th scope="col" className="py-3 pr-6 font-bold">
                    Label
                  </th>
                  <th scope="col" className="py-3 pr-6 font-bold">
                    Means
                  </th>
                  <th scope="col" className="py-3 font-bold">
                    Doesn&apos;t mean
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/80 border-b border-slate-200/80 text-xs">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-slate-50/50"
                  >
                    <td className="py-3.5 pr-6 font-semibold text-slate-700 whitespace-nowrap">
                      {row.label}
                    </td>

                    <td className="py-3.5 pr-6 leading-relaxed text-slate-600">
                      {row.means}
                    </td>

                    <td className="py-3.5 leading-relaxed text-slate-600">
                      {row.doesntMean}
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
