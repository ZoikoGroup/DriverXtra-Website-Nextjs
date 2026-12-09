import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type ReportProcessStep = {
  id: string;
  stepNumber: number | string;
  title: string;
  description: string;
};

export type ReportOutcomeTone = "red" | "amber" | "neutral";

export type ReportOutcomeCardItem = {
  id: string;
  label: string;
  tone: ReportOutcomeTone;
  description: string;
};

const DEFAULT_PROCESS_STEPS: ReportProcessStep[] = [
  {
    id: "received",
    stepNumber: 1,
    title: "Received",
    description: "A receipt — not agreement",
  },
  {
    id: "checking",
    stepNumber: 2,
    title: "Checking",
    description: "An editor checks the source",
  },
  {
    id: "review",
    stepNumber: 3,
    title: "Review",
    description: "Independent review if the issue is significant",
  },
  {
    id: "decision",
    stepNumber: 4,
    title: "Decision",
    description: "One of the five outcomes below",
  },
  {
    id: "published",
    stepNumber: 5,
    title: "Published",
    description: "Note added near the affected text",
  },
];

const DEFAULT_OUTCOME_CARDS: ReportOutcomeCardItem[] = [
  {
    id: "correction",
    label: "Correction",
    tone: "red",
    description:
      "A fact or figure was wrong and has been fixed. The original is kept and the change is explained.",
  },
  {
    id: "clarification",
    label: "Clarification",
    tone: "amber",
    description: "Wording was unclear or incomplete. The facts didn't change.",
  },
  {
    id: "substantial-update",
    label: "Substantial update",
    tone: "amber",
    description: "New information changed the piece. The update is dated.",
  },
  {
    id: "retraction",
    label: "Retraction",
    tone: "red",
    description:
      "The piece couldn't be supported and was withdrawn. A notice stays in its place.",
  },
  {
    id: "no-change",
    label: "No change",
    tone: "neutral",
    description:
      "We checked and the original was accurate. We tell the person who reported it.",
  },
];

function OutcomeCardBadge({
  label,
  tone,
}: {
  label: string;
  tone: ReportOutcomeTone;
}) {
  if (tone === "red") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-red-600"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "amber") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
        />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-slate-400"
      />
      <span>{label}</span>
    </span>
  );
}

type WhatCanHappenAfterYouReportSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  steps?: ReportProcessStep[];
  outcomes?: ReportOutcomeCardItem[];
  className?: string;
};

export default function WhatCanHappenAfterYouReportSection({
  id = "what-can-happen-after-you-report",
  eyebrow = "Outcomes",
  title = "What can happen after you report",
  description,
  steps = DEFAULT_PROCESS_STEPS,
  outcomes = DEFAULT_OUTCOME_CARDS,
  className = "bg-[#F6F8FB]",
}: WhatCanHappenAfterYouReportSectionProps) {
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

        {/* Top Row: 5-Step Process Cards */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {steps.map((step, index) => (
            <Reveal key={step.id} delay={index * 40}>
              <article className="flex h-full flex-col justify-start rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-xs">
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0B1220] text-[11px] font-bold text-[#F5B400]"
                >
                  {step.stepNumber}
                </span>

                <h3 className="mt-4 text-xs font-extrabold text-ink sm:text-[13px]">
                  {step.title}
                </h3>

                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom Row: 5 Outcome Cards */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {outcomes.map((outcome, index) => (
            <Reveal key={outcome.id} delay={140 + index * 40}>
              <article className="flex h-full flex-col justify-start rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-xs">
                <OutcomeCardBadge label={outcome.label} tone={outcome.tone} />

                <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                  {outcome.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
