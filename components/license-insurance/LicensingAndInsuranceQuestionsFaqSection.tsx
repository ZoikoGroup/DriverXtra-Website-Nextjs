"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type LicensingInsuranceFaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};

const DEFAULT_LICENSING_INSURANCE_FAQS: LicensingInsuranceFaqItem[] = [
  {
    id: "does-licensed-mean-protected-against-every-problem",
    question: 'Does "licensed" mean I am protected against every problem?',
    answer:
      "No. Licensure, where required, concerns authorization within a specific trade and region; it is not a quality or payment guarantee.",
  },
  {
    id: "are-all-automotive-services-licensed",
    question: "Are all automotive services licensed?",
    answer:
      "No. Licensing requirements depend on the jurisdiction, vehicle class, and specific type of work performed rather than applying uniformly to every automotive service.",
  },
  {
    id: "what-is-a-certificate-of-insurance",
    question: "What is a certificate of insurance?",
    answer:
      "It is a summary document showing key policy details—such as named insured, cover type, dates, and limits—at a point in time, not the full policy wording or a guarantee of claim payment.",
  },
  {
    id: "does-insured-mean-every-repair-error-is-covered",
    question: "Does insured mean every repair error is covered?",
    answer:
      "No. Cover depends on the policy type, named insured, effective dates, exclusions, excesses, and whether the incident falls within the policy terms.",
  },
  {
    id: "is-driverxtra-the-insurer",
    question: "Is DriverXtra the insurer?",
    answer:
      "No. DriverXtra is not the insurer issuing third-party liability or motor-trade policies; policies are issued by insurers under their own terms.",
  },
  {
    id: "what-if-a-license-has-expired",
    question: "What if a license has expired?",
    answer:
      "An expired credential no longer shows active currency for the expired period—check whether a current renewal or active status has been confirmed.",
  },
  {
    id: "what-if-the-provider-is-licensed-in-another-region",
    question: "What if the provider is licensed in another region?",
    answer:
      "Credentials or permissions in one jurisdiction do not automatically authorise work or satisfy local rules in a different country, state, or region.",
  },
  {
    id: "are-insurance-producer-licenses-same-as-mechanic-credentials",
    question:
      "Are insurance-producer licenses the same as mechanic credentials?",
    answer:
      "No. Insurance producer or broker licensing relates to selling or advising on insurance products, not performing mechanical, diagnostic, or repair work.",
  },
  {
    id: "can-the-provider-upload-their-certificate-online",
    question: "Can the provider upload their certificate online?",
    answer:
      "Providers may submit evidence through supported onboarding or verification workflows, but supplying a file alone does not confirm authenticity or issuer verification.",
  },
  {
    id: "who-checks-a-submitted-license",
    question: "Who checks a submitted license?",
    answer:
      "Checks follow published verification criteria and applicable issuer or records sources—and you can also look up official registries directly yourself.",
  },
  {
    id: "can-a-provider-review-their-own-documents",
    question: "Can a provider review their own documents?",
    answer:
      "No. Self-review by a provider cannot serve as independent verification of credentials or status.",
  },
  {
    id: "how-recent-is-verified",
    question: 'How recent is "verified"?',
    answer:
      "Currency depends on the check date, stated validity or expiry window, and status label shown—always check the dates and whether a renewal is due or expired.",
  },
  {
    id: "does-not-verified-mean-uninsured",
    question: 'Does "not verified" mean uninsured?',
    answer:
      'No. "Not checked" or unverified simply means confirmation is not shown or completed here—it does not prove a provider lacks insurance or licensing.',
  },
  {
    id: "what-if-i-spot-a-misleading-badge",
    question: "What if I spot a misleading badge?",
    answer:
      "Report the concern through the platform's reporting channel so the team can review accuracy, status representation, or policy compliance.",
  },
  {
    id: "can-a-provider-dispute-an-error",
    question: "Can a provider dispute an error?",
    answer:
      "Yes. Providers can submit updated documentation or dispute inaccuracies through the review and support process.",
  },
  {
    id: "are-policy-numbers-publicly-visible",
    question: "Are policy numbers publicly visible?",
    answer:
      "Sensitive policy numbers and personal details are restricted or omitted from public display and browser self-checks to protect privacy and security.",
  },
  {
    id: "are-insurance-limits-enough-to-infer-compensation",
    question: "Are insurance limits enough to infer compensation?",
    answer:
      "No. Stated limits set a ceiling or reference point rather than guaranteeing payout amounts, which remain subject to policy conditions, exclusions, and claim assessment.",
  },
  {
    id: "can-i-book-a-provider-based-on-this-page",
    question: "Can I book a provider based on this page?",
    answer:
      "This page provides general guidance, status definitions, and self-check tools rather than a booking flow or legal ruling.",
  },
];

type LicensingAndInsuranceQuestionsFaqSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  faqs?: LicensingInsuranceFaqItem[];
  className?: string;
};

export default function LicensingAndInsuranceQuestionsFaqSection({
  id = "licensing-and-insurance-questions-faq",
  eyebrow = "FAQ",
  title = "Licensing and insurance questions",
  description,
  faqs = DEFAULT_LICENSING_INSURANCE_FAQS,
  className = "bg-white",
}: LicensingAndInsuranceQuestionsFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    "does-licensed-mean-protected-against-every-problem",
  );

  const toggleFaq = (faqId: string) => {
    setOpenId((prev) => (prev === faqId ? null : faqId));
  };

  return (
    <section id={id} className={`scroll-mt-28 py-20 md:py-24 ${className}`}>
      <div className={container}>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Sticky Eyebrow & Title */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionTitle
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          </div>

          {/* Right Column: Clean Divider Accordion List */}
          <div className="divide-y divide-slate-200/80 border-b border-slate-200/80 lg:col-span-7">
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
