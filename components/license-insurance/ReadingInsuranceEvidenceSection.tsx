import type { ReactNode } from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type InsuranceEvidenceItem = {
  id: string;
  label: string;
  description: string;
};

const DEFAULT_INSURANCE_EVIDENCE_ITEMS: InsuranceEvidenceItem[] = [
  {
    id: "type-of-cover",
    label: "Type of cover:",
    description:
      "Public liability, garage or motor-trade cover, goods in transit, professional indemnity — each covers different things.",
  },
  {
    id: "named-insured",
    label: "Named insured:",
    description:
      "The business named on the policy should match the business doing your job.",
  },
  {
    id: "dates",
    label: "Dates:",
    description: "Check the start and end dates cover the day of your job.",
  },
  {
    id: "limits-and-excess",
    label: "Limits and excess:",
    description:
      "There's a maximum the insurer will pay, and the provider may pay a share first.",
  },
  {
    id: "endorsements",
    label: "Endorsements:",
    description: "Add-ons or exclusions can change what's covered.",
  },
];

type ReadingInsuranceEvidenceSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  items?: InsuranceEvidenceItem[];
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function ReadingInsuranceEvidenceSection({
  id = "reading-insurance-evidence",
  eyebrow = "Insurance",
  title = "Reading insurance evidence",
  description,
  items = DEFAULT_INSURANCE_EVIDENCE_ITEMS,
  imageSrc = "/images/license/2.png",
  imageAlt = "Hands reviewing insurance and tax paperwork beside a smartphone and pen on light wood surface",
  className = "bg-white",
}: ReadingInsuranceEvidenceSectionProps) {
  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-20 ${className}`}>
      <div className={container}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Eyebrow, Title & Key Insurance Criteria List */}
          <Reveal delay={45} className="lg:col-span-6">
            <SectionTitle
              eyebrow={eyebrow}
              title={title}
              description={description}
            />

            <ul className="mt-6 space-y-3.5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600"
                >
                  <Info
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 stroke-[2]"
                  />
                  <span>
                    <strong className="font-bold text-ink">{item.label}</strong>{" "}
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right Column: Edge-to-Edge Zero-Padding Document Visual */}
          <Reveal direction="zoom" delay={110} className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-slate-900 p-0 m-0 shadow-xs">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover p-0 m-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
