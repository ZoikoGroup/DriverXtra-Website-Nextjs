"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type SponsoredContentFaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};

const DEFAULT_SPONSORED_CONTENT_FAQS: SponsoredContentFaqItem[] = [
  {
    id: "is-this-policy-in-effect",
    question: "Is this policy in effect?",
    answer:
      "Not yet. It's a draft (version 0.2) awaiting legal review, so it has no effective date.",
  },
  {
    id: "how-will-i-know-something-is-paid-for",
    question: "How will I know something is paid for?",
    answer:
      "Paid placements, advertorials, sponsored events, and affiliate links carry visible disclosure labels on cards, pages, shares, embeds, or inline links.",
  },
  {
    id: "can-an-advertiser-pay-for-a-better-ranking-or-review",
    question: "Can an advertiser pay for a better ranking or review?",
    answer:
      "No. Rankings, scores, and independent reviews follow published criteria—advertisers cannot pay to move up ranked lists, preview reviews early, or suppress criticism.",
  },
  {
    id: "does-advertising-on-driverxtra-mean-something-is-verified",
    question: "Does advertising on DriverXtra mean something is verified?",
    answer:
      "No. Passing ad or labelling checks does not mean a product, claim, or provider has been independently verified or endorsed.",
  },
  {
    id: "what-are-affiliate-links",
    question: "What are affiliate links?",
    answer:
      "Affiliate links may earn DriverXtra a fee if you click or buy through them. Where used, they are disclosed and do not alter editorial conclusions.",
  },
  {
    id: "can-advertisers-make-any-claim-they-like",
    question: "Can advertisers make any claim they like?",
    answer:
      "No. Claims must be backed by evidence, specify applicable vehicles or products, include market and date context for prices, state warranty limits, and avoid banned claims or prohibited content.",
  },
  {
    id: "what-happens-when-a-campaign-ends",
    question: "What happens when a campaign ends?",
    answer:
      "Once a scheduled campaign ends, the item or placement is either removed or retained with its disclosure label intact.",
  },
  {
    id: "how-do-i-report-a-misleading-ad",
    question: "How do I report a misleading ad?",
    answer:
      "Use the report form above to select the issue, note the page title or link, and add optional details so it can be reviewed.",
  },
];

type SponsoredContentQuestionsFaqSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  faqs?: SponsoredContentFaqItem[];
  className?: string;
};

export default function SponsoredContentQuestionsFaqSection({
  id = "sponsored-content-questions-faq",
  eyebrow = "FAQ",
  title = "Sponsored content questions",
  description,
  faqs = DEFAULT_SPONSORED_CONTENT_FAQS,
  className = "bg-white",
}: SponsoredContentQuestionsFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    "is-this-policy-in-effect",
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
