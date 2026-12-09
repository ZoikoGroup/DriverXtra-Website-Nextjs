"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type ComparisonFaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};

const DEFAULT_COMPARISON_FAQS: ComparisonFaqItem[] = [
  {
    id: "which-car-is-best",
    question: "Which car is best?",
    answer:
      "We don't say. We show the facts side by side, in the order you chose, so you can decide what matters to you.",
  },
  {
    id: "why-are-some-values-not-available",
    question: 'Why are some values "Not available"?',
    answer:
      "When a verified figure isn't available for that exact version, market, or catalog snapshot, we show that it isn't available rather than guessing or substituting a different trim.",
  },
  {
    id: "can-i-compare-mpg-with-an-electric-cars-range",
    question: "Can I compare mpg with an electric car's range?",
    answer:
      "Fuel economy (mpg) measures energy used per unit of distance, while range estimates distance on a full battery or tank. To compare energy costs on a common basis, use the cost-per-mile scenario inputs with your own prices.",
  },
  {
    id: "why-isnt-a-plug-in-hybrids-mpg-in-the-normal-mpg-row",
    question: "Why isn't a plug-in hybrid's mpg in the normal mpg row?",
    answer:
      "Plug-in hybrid figures depend heavily on how often the battery is charged and how miles are split between electric and petrol running, so they are separated from single-fuel figures and can be modelled with your electric share assumption.",
  },
  {
    id: "does-this-tell-me-whether-a-car-has-recalls",
    question: "Does this tell me whether a car has recalls?",
    answer:
      "No. Recalls aren't checked here, and recall status depends on the specific vehicle and registration. Always check official safety/recall channels and separate history or condition checks.",
  },
  {
    id: "are-the-prices-what-ill-pay",
    question: "Are the prices what I'll pay?",
    answer:
      "Not necessarily. Reference prices are starting points or guide figures and exclude dealer offers, finance charges, fees, delivery, tax, insurance, and running costs unless explicitly stated.",
  },
  {
    id: "do-sponsored-placements-change-the-comparison",
    question: "Do sponsored placements change the comparison?",
    answer:
      "No. Paid placements are clearly labelled as sponsored and never alter vehicle order, selection, figures, or editorial conclusions.",
  },
  {
    id: "do-i-need-an-account",
    question: "Do I need an account?",
    answer:
      "No. You can compare vehicles, model scenarios, copy shareable links, and review sources without signing in.",
  },
];

type ComparisonQuestionsFaqSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  faqs?: ComparisonFaqItem[];
  className?: string;
};

export default function ComparisonQuestionsFaqSection({
  id = "comparison-questions-faq",
  eyebrow = "FAQ",
  title = "Comparison questions",
  description,
  faqs = DEFAULT_COMPARISON_FAQS,
  className = "bg-white",
}: ComparisonQuestionsFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>("which-car-is-best");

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
