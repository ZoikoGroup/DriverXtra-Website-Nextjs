"use client";

import { useState, type ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type HelpTopicTone = "default" | "urgent";

export type HelpTopicOption = {
  id: string;
  label: string;
  tone?: HelpTopicTone;
  href?: string;
  description?: string;
  guidanceNote?: string;
  ctaLabel?: string;
};

const DEFAULT_HELP_TOPICS: HelpTopicOption[] = [
  {
    id: "insights-article-or-report-error",
    label: "Something in an Insights article or report is wrong",
    tone: "default",
    description:
      "Report an inaccurate figure, outdated claim, broken link, or unclear explanation in an Insights guide or report.",
    guidanceNote:
      "Include the page URL or title, what is shown, and what you believe is accurate so our editorial team can check it.",
    ctaLabel: "Report an editorial error",
  },
  {
    id: "vehicle-or-part-unsafe-right-now",
    label: "A vehicle or part is unsafe right now",
    tone: "urgent",
    description:
      "Flag an immediate vehicle safety hazard, dangerous part, or urgent safety issue requiring prompt attention.",
    guidanceNote:
      "If there is an immediate physical danger or active road/workshop hazard, follow local emergency or official recall/safety channels right away.",
    ctaLabel: "Report an urgent safety issue",
  },
  {
    id: "personal-data-request",
    label: "My personal data — access, correction or deletion",
    tone: "default",
    description:
      "Submit a privacy request to access, correct, export, or delete personal data associated with your account or enquiry.",
    guidanceNote:
      "We may verify your request before acting on personal records so account or personal data stays protected.",
    ctaLabel: "Submit a privacy request",
  },
  {
    id: "listing-or-ad-breaks-rules",
    label: "A listing or ad breaks the rules",
    tone: "default",
    description:
      "Report an unlabelled paid placement, misleading claim, prohibited item, or marketplace listing that breaches platform rules.",
    guidanceNote:
      "Share the listing or article link and note which rule or label appears wrong.",
    ctaLabel: "Report a listing or ad",
  },
  {
    id: "payment-order-or-refund-problem",
    label: "A payment, order or refund problem",
    tone: "default",
    description:
      "Get help with billing charges, order status, invoices, or refund timelines.",
    guidanceNote:
      "Have your order or transaction reference handy so support can trace the payment record.",
    ctaLabel: "Get payment & order help",
  },
  {
    id: "identity-check-problem",
    label: "An identity check problem",
    tone: "default",
    description:
      "Resolve issues with verification checks, document upload status, or account identity confirmation.",
    guidanceNote:
      "Avoid pasting sensitive ID numbers or unrequested documents in open text fields until a secure channel is provided.",
    ctaLabel: "Get identity check help",
  },
  {
    id: "security-weakness-on-driverxtra",
    label: "A security weakness on DriverXtra",
    tone: "default",
    description:
      "Responsibly report a suspected vulnerability, exposed endpoint, or security issue on DriverXtra.",
    guidanceNote:
      "Share steps to reproduce, affected pages or endpoints, and potential impact without accessing other users' data.",
    ctaLabel: "Report a security issue",
  },
  {
    id: "press-or-general-editorial-enquiry",
    label: "A press or general editorial enquiry",
    tone: "default",
    description:
      "Reach out regarding media requests, citations, methodology questions, or general editorial correspondence.",
    guidanceNote:
      "Include your outlet or organization, topic, and any deadline if time-sensitive.",
    ctaLabel: "Send an editorial enquiry",
  },
];

type WhatDoYouNeedHelpWithSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  topics?: HelpTopicOption[];
  selectedTopicId?: string;
  onSelectTopic?: (topic: HelpTopicOption) => void;
  showDetailPanel?: boolean;
  className?: string;
};

export default function WhatDoYouNeedHelpWithSection({
  id = "what-do-you-need-help-with",
  eyebrow = "Get the right help",
  title = "What do you need help with?",
  description = "Editorial corrections are separate from privacy, safety, payments and security.",
  topics = DEFAULT_HELP_TOPICS,
  selectedTopicId,
  onSelectTopic,
  showDetailPanel = true,
  className = "bg-[#F6F8FB]",
}: WhatDoYouNeedHelpWithSectionProps) {
  const [internalSelectedId, setInternalSelectedId] = useState<string>("");
  const activeId = selectedTopicId ?? internalSelectedId;
  const activeTopic = topics.find((item) => item.id === activeId) ?? null;

  const handleTopicClick = (topic: HelpTopicOption) => {
    setInternalSelectedId((prev) => (prev === topic.id ? "" : topic.id));
    onSelectTopic?.(topic);
  };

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

        <Reveal delay={85}>
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => {
              const isSelected = activeId === topic.id;
              const isUrgent = topic.tone === "urgent";

              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleTopicClick(topic)}
                  className={`flex min-h-[68px] w-full items-center rounded-2xl border px-5 py-4 text-left text-xs font-extrabold leading-snug transition-all duration-200 sm:text-[13px] ${
                    isUrgent
                      ? isSelected
                        ? "border-red-300 bg-red-50/70 text-red-900 ring-1 ring-red-200"
                        : "border-red-200/90 bg-white text-red-900 hover:border-red-300 hover:bg-red-50/40"
                      : isSelected
                        ? "border-[#0B1220] bg-slate-50/90 text-ink ring-1 ring-[#0B1220]/15"
                        : "border-slate-200/80 bg-white text-ink shadow-2xs hover:border-slate-300 hover:bg-slate-50/50"
                  }`}
                >
                  <span>{topic.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {showDetailPanel && activeTopic && (
          <Reveal delay={40}>
            <div
              className={`mt-5 rounded-3xl border p-5 shadow-2xs sm:p-6 ${
                activeTopic.tone === "urgent"
                  ? "border-red-200/90 bg-red-50/40"
                  : "border-slate-200/80 bg-white"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <h3
                    className={`text-xs font-extrabold sm:text-sm ${
                      activeTopic.tone === "urgent"
                        ? "text-red-900"
                        : "text-ink"
                    }`}
                  >
                    {activeTopic.label}
                  </h3>

                  {activeTopic.description && (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {activeTopic.description}
                    </p>
                  )}

                  {activeTopic.guidanceNote && (
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                      {activeTopic.guidanceNote}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {activeTopic.href && (
                    <a
                      href={activeTopic.href}
                      className="rounded-full bg-[#F5B400] px-4 py-2 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400]"
                    >
                      {activeTopic.ctaLabel ?? "Continue"}
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setInternalSelectedId("")}
                    className="text-[11px] font-bold text-slate-500 underline underline-offset-2 hover:text-ink"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
