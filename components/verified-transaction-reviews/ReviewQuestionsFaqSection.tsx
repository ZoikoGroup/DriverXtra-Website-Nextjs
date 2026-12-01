"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type ReviewFaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};

const DEFAULT_REVIEW_FAQS: ReviewFaqItem[] = [
  {
    id: "what-does-verified-transaction-mean",
    question: "What does Verified Transaction mean?",
    answer:
      "It means an approved evidence source links the review to a qualifying service transaction. It does not independently prove every factual statement.",
  },
  {
    id: "are-verified-reviews-the-same-as-verified-providers",
    question: "Are verified reviews the same as verified providers?",
    answer:
      "No. A verified-transaction label applies to a confirmed service review, whereas provider or seller verification covers separate published business checks.",
  },
  {
    id: "does-a-high-rating-guarantee-a-successful-service",
    question: "Does a high rating guarantee a successful service?",
    answer:
      "No. Past ratings reflect completed reviews over time and do not guarantee identical outcomes, pricing, or timing on a future job.",
  },
  {
    id: "why-is-a-review-pending",
    question: "Why is a review pending?",
    answer:
      "A review may sit pending while transaction confirmation is checked or while it awaits objective publication, policy, or safety checks.",
  },
  {
    id: "can-someone-review-without-completing-the-service",
    question: "Can someone review without completing the service?",
    answer:
      "Verified-transaction reviews require a completed service confirmed by an approved source—a booking or payment alone is not enough.",
  },
  {
    id: "what-happens-after-a-refund",
    question: "What happens after a refund?",
    answer:
      "Refunds or adjustments can affect transaction eligibility or review status depending on whether a qualifying completed service occurred and applicable program rules.",
  },
  {
    id: "can-providers-remove-poor-reviews",
    question: "Can providers remove poor reviews?",
    answer:
      "Providers cannot remove reviews simply because they are critical or unfavourable; removals occur only for documented policy or legal reasons.",
  },
  {
    id: "can-i-edit-a-review",
    question: "Can I edit a review?",
    answer:
      "Whether a submitted review can be edited or updated depends on publication status, moderation checks, and platform review rules.",
  },
  {
    id: "how-is-the-overall-score-calculated",
    question: "How is the overall score calculated?",
    answer:
      "The average rating reflects published, verified-transaction reviews across the displayed period rather than every job or customer interaction.",
  },
  {
    id: "what-if-a-review-contains-private-details",
    question: "What if a review contains private details?",
    answer:
      "Use the report option on the review or response so the team can review personal or sensitive details under privacy and safety rules.",
  },
  {
    id: "what-if-the-provider-disputes-a-review",
    question: "What if the provider disputes a review?",
    answer:
      "A provider can submit a separate provider response or flag potential policy/factual issues for review without hiding legitimate critical feedback.",
  },
  {
    id: "does-a-provider-response-mean-agreement",
    question: "Does a provider response mean agreement?",
    answer:
      "No. A provider response is a reply written by the provider and does not mean the reviewer accepts it or agrees with the response.",
  },
  {
    id: "are-sponsored-reviews-included",
    question: "Are sponsored reviews included?",
    answer:
      "Paid or incentivized promotional reviews are restricted or excluded under review integrity rules so verified-transaction feedback stays independent.",
  },
  {
    id: "can-i-review-more-than-once",
    question: "Can I review more than once?",
    answer:
      "Typically one review is tied to each qualifying confirmed service transaction rather than multiple reviews for the same completed job.",
  },
  {
    id: "how-are-fake-reviews-addressed",
    question: "How are fake reviews addressed?",
    answer:
      "Reviews go through transaction confirmation and publication checks, and items that breach authenticity or policy rules can be held or removed.",
  },
  {
    id: "are-review-policies-the-same-everywhere",
    question: "Are review policies the same everywhere?",
    answer:
      "Core integrity principles are consistent, while local legal, consumer protection, and market requirements can shape specific rules or disclosures.",
  },
  {
    id: "can-i-appeal-a-moderation-decision",
    question: "Can I appeal a moderation decision?",
    answer:
      "Yes, reviewers or providers can request a review or appeal of a moderation or publication decision through the available support or dispute channel.",
  },
  {
    id: "who-can-read-my-transaction-record",
    question: "Who can read my transaction record?",
    answer:
      "Underlying transaction records are protected under privacy and confidentiality rules; public reviews display only permitted job category, month, and allowed details.",
  },
];

type ReviewQuestionsFaqSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  faqs?: ReviewFaqItem[];
  className?: string;
};

export default function ReviewQuestionsFaqSection({
  id = "review-questions-faq",
  eyebrow = "FAQ",
  title = "Review questions",
  description,
  faqs = DEFAULT_REVIEW_FAQS,
  className = "bg-[#F6F8FB]",
}: ReviewQuestionsFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    "what-does-verified-transaction-mean",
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
