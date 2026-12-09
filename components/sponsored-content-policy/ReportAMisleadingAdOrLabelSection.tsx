"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type AdReportProblemOption = {
  value: string;
  label: string;
};

export type AdReportSubmissionPayload = {
  problem: string;
  location: string;
  details: string;
};

const DEFAULT_REPORT_PROBLEMS: AdReportProblemOption[] = [
  {
    value: "unlabelled-paid-content",
    label: "Paid content isn't labelled clearly",
  },
  {
    value: "misleading-price-or-claim",
    label: "A price or claim is misleading",
  },
  {
    value: "safety-or-risk",
    label: "It could put someone at risk",
  },
  {
    value: "unauthorized-brand-or-content",
    label: "It uses my brand or content without permission",
  },
];

type ReportAMisleadingAdOrLabelSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  problemQuestion?: string;
  problemOptions?: AdReportProblemOption[];
  missingProblemMessage?: ReactNode;
  locationLabel?: string;
  locationPlaceholder?: string;
  detailsLabel?: string;
  detailsPlaceholder?: string;
  privacyNote?: ReactNode;
  submitLabel?: string;
  submittedMessage?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  onSubmitReport?: (payload: AdReportSubmissionPayload) => Promise<void> | void;
  className?: string;
};

export default function ReportAMisleadingAdOrLabelSection({
  id = "report-a-misleading-ad-or-label",
  eyebrow = "Report",
  title = "Report a misleading ad or label",
  description,
  problemQuestion = "What's the problem?",
  problemOptions = DEFAULT_REPORT_PROBLEMS,
  missingProblemMessage = "Choose a problem.",
  locationLabel = "Where did you see it?",
  locationPlaceholder = "Page title or link",
  detailsLabel = "Details (optional)",
  detailsPlaceholder = "",
  privacyNote = "No personal details needed.",
  submitLabel = "Send report",
  submittedMessage = "Report noted for review. No personal details were required.",
  imageSrc = "/images/sponsored-content-policy/3.png",
  imageAlt = "Laptop displaying code editor on white desk beside potted plant and yellow mug",
  onSubmitReport,
  className = "bg-[#F6F8FB]",
}: ReportAMisleadingAdOrLabelSectionProps) {
  const [selectedProblem, setSelectedProblem] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [showMissingError, setShowMissingError] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleProblemSelect = (value: string) => {
    setSelectedProblem(value);
    setShowMissingError(false);
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedProblem) {
      setShowMissingError(true);
      return;
    }

    setShowMissingError(false);
    setIsSubmitting(true);

    try {
      await onSubmitReport?.({
        problem: selectedProblem,
        location: location.trim(),
        details: details.trim(),
      });
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedProblem("");
    setLocation("");
    setDetails("");
    setShowMissingError(false);
    setSubmitted(false);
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

        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Report Form Card (6 cols) */}
          <Reveal delay={75} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7"
            >
              {/* Problem Radio Group */}
              <fieldset>
                <legend className="text-xs font-extrabold text-ink">
                  {problemQuestion}
                </legend>

                <div className="mt-3 space-y-2.5">
                  {problemOptions.map((option) => {
                    const checked = selectedProblem === option.value;
                    return (
                      <label
                        key={option.value}
                        className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700"
                      >
                        <input
                          type="radio"
                          name="ad-report-problem"
                          value={option.value}
                          checked={checked}
                          onChange={() => handleProblemSelect(option.value)}
                          className="h-3.5 w-3.5 accent-[#0B1220]"
                        />
                        <span>{option.label}</span>
                      </label>
                    );
                  })}
                </div>

                {showMissingError && missingProblemMessage && (
                  <p
                    role="alert"
                    className="mt-2 text-[11px] font-medium text-slate-600"
                  >
                    {missingProblemMessage}
                  </p>
                )}
              </fieldset>

              {/* Where Did You See It */}
              <div className="mt-5">
                <label
                  htmlFor="ad-report-location"
                  className="mb-1.5 block text-xs font-extrabold text-ink"
                >
                  {locationLabel}
                </label>
                <input
                  id="ad-report-location"
                  type="text"
                  placeholder={locationPlaceholder}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                />
              </div>

              {/* Details (Optional) */}
              <div className="mt-4">
                <label
                  htmlFor="ad-report-details"
                  className="mb-1.5 block text-xs font-extrabold text-ink"
                >
                  {detailsLabel}
                </label>
                <textarea
                  id="ad-report-details"
                  rows={3}
                  placeholder={detailsPlaceholder}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                />
              </div>

              {privacyNote && (
                <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
                  {privacyNote}
                </p>
              )}

              {submitted ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{submittedMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[11px] font-bold text-ink underline underline-offset-2"
                  >
                    Submit another
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 rounded-full bg-[#F5B400] px-5 py-2.5 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400] disabled:opacity-60"
                >
                  {isSubmitting ? "Sending..." : submitLabel}
                </button>
              )}
            </form>
          </Reveal>

          {/* Right Column: Edge-to-Edge Zero-Padding Workspace Visual (6 cols) */}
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
