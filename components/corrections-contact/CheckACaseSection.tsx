"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type CaseLookupStatusTone = "open" | "resolved" | "not-found";

export type CaseLookupResult = {
  reference: string;
  statusLabel: string;
  tone: CaseLookupStatusTone;
  summary: string;
  updatedAt?: string;
  stage?: string;
};

export type CaseLookupQuery = {
  reference: string;
  privateCode: string;
};

const SAMPLE_CASE_LOOKUP: Record<string, CaseLookupResult> = {
  "CR-7Q2F4": {
    reference: "CR-7Q2F4",
    statusLabel: "Under editorial review",
    tone: "open",
    stage: "Source & figure verification",
    updatedAt: "27 Nov 2026",
    summary:
      "Your correction request is logged and currently being checked against cited figures and method notes.",
  },
};

type CheckACaseSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  referenceLabel?: string;
  referencePlaceholder?: string;
  privateCodeLabel?: string;
  privateCodePlaceholder?: string;
  submitLabel?: string;
  onCheckCase?: (
    query: CaseLookupQuery,
  ) => Promise<CaseLookupResult | null> | CaseLookupResult | null;
  className?: string;
};

export default function CheckACaseSection({
  id = "check-a-case",
  eyebrow = "Your request",
  title = "Check a case",
  description = "Enter the reference and private code from your receipt. Example: CR-7Q2F4 and blue-gate-41.",
  referenceLabel = "Reference",
  referencePlaceholder = "",
  privateCodeLabel = "Private code",
  privateCodePlaceholder = "",
  submitLabel = "Check",
  onCheckCase,
  className = "bg-[#F6F8FB]",
}: CheckACaseSectionProps) {
  const [reference, setReference] = useState<string>("");
  const [privateCode, setPrivateCode] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [result, setResult] = useState<CaseLookupResult | null>(null);
  const [isChecking, setIsChecking] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanRef = reference.trim().toUpperCase();
    const cleanCode = privateCode.trim().toLowerCase();

    if (!cleanRef || !cleanCode) {
      setResult(null);
      setErrorMessage("Enter both a reference and a private code.");
      return;
    }

    setErrorMessage("");
    setIsChecking(true);

    try {
      const customResult = await onCheckCase?.({
        reference: cleanRef,
        privateCode: cleanCode,
      });

      if (customResult) {
        setResult(customResult);
        return;
      }

      const sampleMatch = SAMPLE_CASE_LOOKUP[cleanRef];
      if (sampleMatch && cleanCode === "blue-gate-41") {
        setResult(sampleMatch);
      } else {
        setResult({
          reference: cleanRef,
          statusLabel: "No matching case found",
          tone: "not-found",
          summary:
            "Check that both the reference and private code match your receipt exactly (example: CR-7Q2F4 and blue-gate-41).",
        });
      }
    } finally {
      setIsChecking(false);
    }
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
          <div className="mt-7 max-w-xl">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Reference */}
                <div>
                  <label
                    htmlFor="case-lookup-reference"
                    className="mb-1.5 block text-xs font-extrabold text-ink"
                  >
                    {referenceLabel}
                  </label>
                  <input
                    id="case-lookup-reference"
                    type="text"
                    placeholder={referencePlaceholder}
                    value={reference}
                    onChange={(e) => {
                      setReference(e.target.value);
                      if (errorMessage) setErrorMessage("");
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  />
                </div>

                {/* Private Code */}
                <div>
                  <label
                    htmlFor="case-lookup-private-code"
                    className="mb-1.5 block text-xs font-extrabold text-ink"
                  >
                    {privateCodeLabel}
                  </label>
                  <input
                    id="case-lookup-private-code"
                    type="password"
                    autoComplete="off"
                    placeholder={privateCodePlaceholder}
                    value={privateCode}
                    onChange={(e) => {
                      setPrivateCode(e.target.value);
                      if (errorMessage) setErrorMessage("");
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  />
                </div>
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-3 text-[11px] font-medium text-red-600"
                >
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isChecking}
                className="mt-4 rounded-full bg-[#0B1220] px-5 py-2 text-xs font-extrabold text-white shadow-2xs transition-colors hover:bg-slate-800 disabled:opacity-60"
              >
                {isChecking ? "Checking..." : submitLabel}
              </button>

              {result && (
                <div
                  className={`mt-5 rounded-2xl border p-4 ${
                    result.tone === "resolved"
                      ? "border-emerald-200/80 bg-emerald-50/50"
                      : result.tone === "open"
                        ? "border-amber-200/80 bg-amber-50/40"
                        : "border-slate-200 bg-slate-50/70"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-ink">
                      {result.tone === "resolved" ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertCircle
                          className={`h-4 w-4 shrink-0 ${
                            result.tone === "open"
                              ? "text-amber-600"
                              : "text-slate-500"
                          }`}
                        />
                      )}
                      <span>
                        {result.reference} · {result.statusLabel}
                      </span>
                    </span>

                    {result.updatedAt && (
                      <span className="text-[11px] font-medium text-slate-500">
                        Updated {result.updatedAt}
                      </span>
                    )}
                  </div>

                  {result.stage && (
                    <p className="mt-1.5 text-[11px] font-bold text-slate-600">
                      Stage: {result.stage}
                    </p>
                  )}

                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {result.summary}
                  </p>
                </div>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
