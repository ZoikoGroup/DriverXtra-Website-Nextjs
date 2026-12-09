import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type EvidenceKindTone = "observed" | "amber" | "red" | "neutral";

export type EvidenceKindRow = {
  id: string;
  type: string;
  meaning: string;
  publishedStatus: string;
  tone: EvidenceKindTone;
};

const DEFAULT_EVIDENCE_KIND_ROWS: EvidenceKindRow[] = [
  {
    id: "observed",
    type: "Observed",
    meaning: "Counted or measured from a source",
    publishedStatus: "Yes — as labelled examples",
    tone: "observed",
  },
  {
    id: "calculated-from-observed",
    type: "Calculated from observed",
    meaning: "Worked out from observed figures with a stated formula",
    publishedStatus: "Yes — as labelled examples",
    tone: "amber",
  },
  {
    id: "calculated-from-your-inputs",
    type: "Calculated from your inputs",
    meaning: "Worked out from numbers you enter",
    publishedStatus: "Yes — in calculators",
    tone: "neutral",
  },
  {
    id: "modelled-estimate",
    type: "Modelled estimate",
    meaning: "Gaps filled using assumptions",
    publishedStatus: "No",
    tone: "red",
  },
  {
    id: "forecast",
    type: "Forecast",
    meaning: "A prediction about the future",
    publishedStatus: "No",
    tone: "red",
  },
  {
    id: "editorial-opinion",
    type: "Editorial opinion",
    meaning: "An editor's judgement",
    publishedStatus: "Only labelled as opinion",
    tone: "neutral",
  },
];

function EvidenceTypeLabel({
  type,
  tone,
}: {
  type: string;
  tone: EvidenceKindTone;
}) {
  if (tone === "observed") {
    return (
      <span className="inline-flex items-center gap-2 font-bold text-emerald-700">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
        />
        <span>{type}</span>
      </span>
    );
  }

  if (tone === "amber") {
    return (
      <span className="inline-flex items-center gap-2 font-bold text-amber-800">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
        />
        <span>{type}</span>
      </span>
    );
  }

  if (tone === "red") {
    return (
      <span className="inline-flex items-center gap-2 font-bold text-red-700">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-red-600"
        />
        <span>{type}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 font-bold text-slate-600">
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-slate-400"
      />
      <span>{type}</span>
    </span>
  );
}

type EveryFigureSaysWhatKindItIsSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  rows?: EvidenceKindRow[];
  footnote?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function EveryFigureSaysWhatKindItIsSection({
  id = "every-figure-says-what-kind-it-is",
  eyebrow = "Evidence types",
  title = "Every figure says what kind it is",
  description,
  rows = DEFAULT_EVIDENCE_KIND_ROWS,
  footnote = "Unknown values are shown as unknown or withheld — never as zero.",
  imageSrc = "/images/methodology/2.png",
  imageAlt = "Laptop displaying code editor on white desk beside potted plant and yellow mug",
  className = "bg-[#F6F8FB]",
}: EveryFigureSaysWhatKindItIsSectionProps) {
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
            <table className="w-full min-w-[660px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-600">
                  <th scope="col" className="w-[34%] py-3 pr-6 font-bold">
                    Type
                  </th>
                  <th scope="col" className="w-[36%] py-3 pr-6 font-bold">
                    Meaning
                  </th>
                  <th scope="col" className="w-[30%] py-3 font-bold">
                    Published on Insights now?
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/80 border-b border-slate-200/80 text-xs">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-middle transition-colors hover:bg-slate-50/50"
                  >
                    <td className="py-3.5 pr-6 whitespace-nowrap">
                      <EvidenceTypeLabel type={row.type} tone={row.tone} />
                    </td>

                    <td className="py-3.5 pr-6 leading-relaxed text-slate-600">
                      {row.meaning}
                    </td>

                    <td className="py-3.5 leading-relaxed text-slate-600">
                      {row.publishedStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {footnote && (
          <Reveal delay={110}>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              {footnote}
            </p>
          </Reveal>
        )}

        {imageSrc && (
          <Reveal direction="zoom" delay={140}>
            <div className="mt-6 max-w-md overflow-hidden rounded-3xl border border-slate-200/70 p-0 m-0 shadow-2xs">
              <div className="relative aspect-[16/10] w-full p-0 m-0">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 448px"
                  className="h-full w-full object-cover p-0 m-0"
                />
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
