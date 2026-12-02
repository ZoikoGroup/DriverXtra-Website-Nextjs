import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type VerifiedReviewStep = {
  id: string;
  stepNumber: number | string;
  text: string;
};

const DEFAULT_VERIFIED_REVIEW_STEPS: VerifiedReviewStep[] = [
  {
    id: "service-completed-and-confirmed",
    stepNumber: 1,
    text: "A service is completed and confirmed by an approved source",
  },
  {
    id: "customer-invited-to-review",
    stepNumber: 2,
    text: "The customer is invited to review that job",
  },
  {
    id: "checked-against-publication-rules",
    stepNumber: 3,
    text: "The review is checked against publication rules",
  },
  {
    id: "published-with-service-and-month",
    stepNumber: 4,
    text: "It's published with the job's service and month",
  },
  {
    id: "provider-may-reply-separately",
    stepNumber: 5,
    text: "The provider may reply, shown separately",
  },
];

type HowReviewBecomesVerifiedTransactionSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  footnote?: ReactNode;
  steps?: VerifiedReviewStep[];
  className?: string;
};

export default function HowReviewBecomesVerifiedTransactionSection({
  id = "how-a-review-becomes-verified-transaction",
  eyebrow = "Method",
  title = 'How a review becomes "verified transaction"',
  description,
  footnote = "A payment or booking on its own doesn't make a review verified — the service must be confirmed as completed.",
  steps = DEFAULT_VERIFIED_REVIEW_STEPS,
  className = "bg-[#F6F8FB]",
}: HowReviewBecomesVerifiedTransactionSectionProps) {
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

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {steps.map((step, index) => (
            <Reveal key={step.id} delay={index * 45}>
              <article className="flex h-full flex-col justify-start rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-xs">
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0B1220] text-[11px] font-bold text-white"
                >
                  {step.stepNumber}
                </span>

                <p className="mt-4 text-xs font-bold leading-snug text-ink sm:text-[13px]">
                  {step.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {footnote && (
          <Reveal delay={140}>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              {footnote}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
