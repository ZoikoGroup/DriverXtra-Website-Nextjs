"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type CorrectionsFaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};

const DEFAULT_CORRECTIONS_FAQS: CorrectionsFaqItem[] = [
  {
    id: "does-sending-a-request-mean-you-agree-theres-an-error",
    question: "Does sending a request mean you agree there's an error?",
    answer:
      "No. We'll confirm we received it. That's all a receipt means — we then check the source and decide.",
  },
  {
    id: "how-long-will-it-take",
    question: "How long will it take?",
    answer:
      "Turnaround depends on how quickly the cited source, method notes, or specialist reviewer can be checked, and more complex issues may take longer.",
  },
  {
    id: "will-my-name-appear-publicly",
    question: "Will my name appear publicly?",
    answer:
      "No. Your name is never shown in public correction notes, and personal details are not required to submit a report.",
  },
  {
    id: "what-if-you-decide-not-to-change-anything",
    question: "What if you decide not to change anything?",
    answer:
      "If our check shows the original figure or wording stands, it is recorded as No change and we let you know if you left an email or case reference.",
  },
  {
    id: "can-an-advertiser-or-the-author-stop-a-correction",
    question: "Can an advertiser or the author stop a correction?",
    answer:
      "No. Advertisers and authors cannot block a valid factual correction, clarification, substantial update, or retraction when evidence warrants it.",
  },
  {
    id: "do-corrections-reach-copies-elsewhere",
    question: "Do corrections reach copies elsewhere?",
    answer:
      "Where possible we notify syndication or partner feeds, though copies shared or republished elsewhere may not update straight away.",
  },
  {
    id: "is-this-the-place-for-privacy-or-payment-problems",
    question: "Is this the place for privacy or payment problems?",
    answer:
      "No. Editorial corrections are handled separately from personal data requests, safety hazards, payment or refund issues, identity checks, and security reports.",
  },
  {
    id: "are-there-contact-phone-numbers-or-hours",
    question: "Are there contact phone numbers or hours?",
    answer:
      "Use the topic selector and forms on this page to submit and track requests, or check the relevant contact routing for non-editorial enquiries.",
  },
];

type CorrectionsQuestionsFaqSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  faqs?: CorrectionsFaqItem[];
  className?: string;
};

export default function CorrectionsQuestionsFaqSection({
  id = "corrections-questions-faq",
  eyebrow = "FAQ",
  title = "Corrections questions",
  description,
  faqs = DEFAULT_CORRECTIONS_FAQS,
  className = "bg-white",
}: CorrectionsQuestionsFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    "does-sending-a-request-mean-you-agree-theres-an-error",
  );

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
