"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type MethodologyFaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};

const DEFAULT_METHODOLOGY_FAQS: MethodologyFaqItem[] = [
  {
    id: "are-these-figures-real",
    question: "Are these figures real?",
    answer:
      "Not yet. No data source is connected. Every published figure on Insights is a labelled synthetic example, and each method here is a draft.",
  },
  {
    id: "whats-the-difference-between-observed-and-modelled",
    question: "What's the difference between observed and modelled?",
    answer:
      "Observed figures are counted or measured directly from a source (or calculated with a stated formula from observed figures), whereas modelled estimates fill gaps using assumptions rather than direct observation.",
  },
  {
    id: "why-are-some-figures-withheld",
    question: "Why are some figures withheld?",
    answer:
      "Figures are withheld when sample sizes fall below a measure's minimum threshold or when data is unavailable—withheld or unknown values are never replaced with zero.",
  },
  {
    id: "can-i-compare-any-two-figures-on-insights",
    question: "Can I compare any two figures on Insights?",
    answer:
      "No. Direct comparison requires matching definitions, units, evidence types, boundaries, time periods, and adequate sample sizes.",
  },
  {
    id: "what-happens-when-a-method-changes",
    question: "What happens when a method changes?",
    answer:
      "Method versions and updates are recorded in the change log and pinned to published results so readers can see what changed and whether figures remain comparable.",
  },
  {
    id: "can-i-reuse-your-data",
    question: "Can I reuse your data?",
    answer:
      "Reuse depends on source rights, licensing terms, and whether figures are synthetic examples or governed by external/commercial data restrictions.",
  },
  {
    id: "do-sponsors-affect-methods",
    question: "Do sponsors affect methods?",
    answer:
      "No. Sponsors and advertisers do not set statistical definitions, formulas, sample thresholds, or editorial methodology rules.",
  },
  {
    id: "who-reviews-methods-for-ev-finance-or-safety-topics",
    question: "Who reviews methods for EV, finance or safety topics?",
    answer:
      "Figures are checked by a second reviewer, with subject-matter specialists reviewing EV, finance, and safety topics.",
  },
];

type MethodologyQuestionsFaqSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  faqs?: MethodologyFaqItem[];
  className?: string;
};

export default function MethodologyQuestionsFaqSection({
  id = "methodology-questions-faq",
  eyebrow = "FAQ",
  title = "Methodology questions",
  description,
  faqs = DEFAULT_METHODOLOGY_FAQS,
  className = "bg-white",
}: MethodologyQuestionsFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>("are-these-figures-real");

  const toggleFaq = (faqId: string) => {
    setOpenId((prev) => (prev === faqId ? null : faqId));
  };

  return (
    <section id={id} className={`scroll-mt-28 py-20 md:py-24 ${className}`}>
      <div className={container}>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Sticky Eyebrow & Title */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionTitle
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          </div>

          {/* Right Column: Clean Divider Accordion List */}
          <div className="divide-y divide-slate-200/80 border-b border-slate-200/80 lg:col-span-8">
            {faqs.map((faq, index) => {
              const isOpen = openId === faq.id;

              return (
                <Reveal key={faq.id} delay={index * 15}>
                  <div className="py-5 first:pt-0">
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span
                        className={`text-xs font-bold sm:text-sm ${
                          isOpen ? "text-ink" : "text-slate-800 hover:text-ink"
                        }`}
                      >
                        {faq.question}
                      </span>

                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#F5B400] text-ink shadow-2xs"
                            : "border border-slate-200 bg-slate-50/70 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        {isOpen ? (
                          <X className="h-3.5 w-3.5 stroke-[2.5]" />
                        ) : (
                          <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mt-3 pr-10 text-xs leading-relaxed text-slate-500 sm:text-sm">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
