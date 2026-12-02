"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown, FileText } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type CoverTypeOption = {
  value: string;
  label: string;
};

export type CertificateCheckFinding = {
  id: string;
  tone: "ok" | "warn" | "info";
  title: string;
  detail: string;
};

export type CertificateCheckResult = {
  findings: CertificateCheckFinding[];
};

const DEFAULT_COVER_TYPES: CoverTypeOption[] = [
  { value: "not-sure", label: "Not shown / not sure" },
  { value: "public-liability", label: "Public liability" },
  { value: "motor-trade", label: "Garage / motor-trade cover" },
  { value: "goods-in-transit", label: "Goods in transit" },
  { value: "professional-indemnity", label: "Professional indemnity" },
];

function normalizeName(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function parseIsoDate(value: string): Date | null {
  if (!value) return null;
  const parts = value.split("-");
  if (parts.length !== 3) return null;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(Date.UTC(year, month, day));
  return Number.isNaN(date.getTime()) ? null : date;
}

function evaluateCertificateLocally(input: {
  businessHiring: string;
  namedInsured: string;
  policyStart: string;
  policyEnd: string;
  jobDate: string;
  coverType: string;
}): CertificateCheckResult {
  const findings: CertificateCheckFinding[] = [];

  const hiredNorm = normalizeName(input.businessHiring);
  const insuredNorm = normalizeName(input.namedInsured);

  if (hiredNorm && insuredNorm) {
    if (hiredNorm === insuredNorm) {
      findings.push({
        id: "name-exact",
        tone: "ok",
        title: "Named insured matches business name entered",
        detail:
          "The two name entries match textually. Confirm legal entity registration or trading names separately.",
      });
    } else if (
      hiredNorm.includes(insuredNorm) ||
      insuredNorm.includes(hiredNorm)
    ) {
      findings.push({
        id: "name-partial",
        tone: "warn",
        title: "Partial name match between hired business and named insured",
        detail:
          "Check whether the certificate names a parent company, trading name, or different legal entity.",
      });
    } else {
      findings.push({
        id: "name-mismatch",
        tone: "warn",
        title: "Named insured differs from business you're hiring",
        detail:
          "The named insured does not match the business name entered. Check if a trading name, branch, or separate entity applies.",
      });
    }
  } else if (hiredNorm || insuredNorm) {
    findings.push({
      id: "name-incomplete",
      tone: "info",
      title: "Only one business name entered",
      detail:
        "Enter both the business you're hiring and the named insured on the certificate to compare them.",
    });
  }

  const start = parseIsoDate(input.policyStart);
  const end = parseIsoDate(input.policyEnd);
  const job = parseIsoDate(input.jobDate);

  if (start && end && end.getTime() < start.getTime()) {
    findings.push({
      id: "dates-inverted",
      tone: "warn",
      title: "Policy end date is earlier than policy start date",
      detail: "Double-check the start and end dates on the certificate.",
    });
  }

  if (job && start && end && end.getTime() >= start.getTime()) {
    const jobTime = job.getTime();
    if (jobTime >= start.getTime() && jobTime <= end.getTime()) {
      findings.push({
        id: "job-within-dates",
        tone: "ok",
        title: "Job date falls within policy start and end dates",
        detail:
          "The stated job date sits between the policy dates entered, subject to policy terms, conditions, and exclusions.",
      });
    } else if (jobTime > end.getTime()) {
      findings.push({
        id: "job-after-end",
        tone: "warn",
        title: "Job date is after the policy end date",
        detail:
          "The policy dates entered would have expired before the job date unless renewed on a separate certificate.",
      });
    } else {
      findings.push({
        id: "job-before-start",
        tone: "warn",
        title: "Job date is before the policy start date",
        detail: "The job date entered precedes the policy start date shown.",
      });
    }
  } else if (job && (!start || !end)) {
    findings.push({
      id: "dates-missing-range",
      tone: "info",
      title: "Policy start or end date not both entered",
      detail:
        "Add both policy start and end dates to check whether the job date falls inside the policy window.",
    });
  }

  if (input.coverType === "not-sure") {
    findings.push({
      id: "cover-not-sure",
      tone: "info",
      title: "Type of cover marked as not shown / not sure",
      detail:
        "Check what cover type, limits, and endorsements actually apply to the work being carried out.",
    });
  } else {
    const selectedCover = DEFAULT_COVER_TYPES.find(
      (c) => c.value === input.coverType,
    );
    findings.push({
      id: "cover-selected",
      tone: "info",
      title: `Cover selected: ${selectedCover?.label ?? input.coverType}`,
      detail:
        "Verify that this cover type and any schedule endorsements match the specific job and risk.",
    });
  }

  findings.push({
    id: "browser-only-disclaimer",
    tone: "info",
    title: "Local browser check only — not confirmation of authenticity",
    detail:
      "Nothing is uploaded or saved. This check does not confirm the certificate is genuine, active with the insurer, or sufficient for your job.",
  });

  return { findings };
}

type CheckACertificateYouWereGivenSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  businessHiringLabel?: string;
  namedInsuredLabel?: string;
  policyStartLabel?: string;
  policyEndLabel?: string;
  jobDateLabel?: string;
  coverTypeLabel?: string;
  submitLabel?: string;
  emptyStateNote?: ReactNode;
  coverOptions?: CoverTypeOption[];
  onCheckSubmit?: (payload: {
    businessHiring: string;
    namedInsured: string;
    policyStart: string;
    policyEnd: string;
    jobDate: string;
    coverType: string;
  }) => CertificateCheckResult | void;
  className?: string;
};

export default function CheckACertificateYouWereGivenSection({
  id = "check-a-certificate-you-were-given",
  eyebrow = "Self-check",
  title = "Check a certificate you were given",
  description = "Enter a few details from a certificate a provider showed you. The check runs in your browser — nothing is uploaded or saved. It can't confirm the policy is genuine.",
  businessHiringLabel = "Business you're hiring",
  namedInsuredLabel = "Named insured on the certificate",
  policyStartLabel = "Policy start date",
  policyEndLabel = "Policy end date",
  jobDateLabel = "Date of your job",
  coverTypeLabel = "Type of cover shown",
  submitLabel = "Check these details",
  emptyStateNote = "Results appear here. Don't enter policy numbers or personal details.",
  coverOptions = DEFAULT_COVER_TYPES,
  onCheckSubmit,
  className = "bg-white",
}: CheckACertificateYouWereGivenSectionProps) {
  const [businessHiring, setBusinessHiring] = useState<string>("");
  const [namedInsured, setNamedInsured] = useState<string>("");
  const [policyStart, setPolicyStart] = useState<string>("");
  const [policyEnd, setPolicyEnd] = useState<string>("");
  const [jobDate, setJobDate] = useState<string>("");
  const [coverType, setCoverType] = useState<string>("not-sure");
  const [result, setResult] = useState<CertificateCheckResult | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      businessHiring,
      namedInsured,
      policyStart,
      policyEnd,
      jobDate,
      coverType,
    };

    const customResult = onCheckSubmit?.(payload);
    if (customResult) {
      setResult(customResult);
    } else {
      setResult(evaluateCertificateLocally(payload));
    }
  };

  const hasFindings = useMemo(
    () => Boolean(result && result.findings.length > 0),
    [result],
  );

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
          <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Form Card (7 cols) */}
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-7"
            >
              <div className="grid gap-4 sm:grid-cols-3">
                {/* Business you're hiring */}
                <div>
                  <label
                    htmlFor="cert-business-hiring"
                    className="mb-1.5 flex min-h-[28px] items-end text-[11px] font-bold leading-tight text-ink"
                  >
                    {businessHiringLabel}
                  </label>
                  <input
                    id="cert-business-hiring"
                    type="text"
                    autoComplete="off"
                    value={businessHiring}
                    onChange={(e) => setBusinessHiring(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  />
                </div>

                {/* Named insured on the certificate */}
                <div>
                  <label
                    htmlFor="cert-named-insured"
                    className="mb-1.5 flex min-h-[28px] items-end text-[11px] font-bold leading-tight text-ink"
                  >
                    {namedInsuredLabel}
                  </label>
                  <input
                    id="cert-named-insured"
                    type="text"
                    autoComplete="off"
                    value={namedInsured}
                    onChange={(e) => setNamedInsured(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  />
                </div>

                {/* Policy start date */}
                <div>
                  <label
                    htmlFor="cert-policy-start"
                    className="mb-1.5 flex min-h-[28px] items-end text-[11px] font-bold leading-tight text-ink"
                  >
                    {policyStartLabel}
                  </label>
                  <input
                    id="cert-policy-start"
                    type="date"
                    placeholder="mm/dd/yyyy"
                    value={policyStart}
                    onChange={(e) => setPolicyStart(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 shadow-2xs transition-colors focus:border-slate-400 focus:text-ink focus:outline-hidden"
                  />
                </div>

                {/* Policy end date */}
                <div>
                  <label
                    htmlFor="cert-policy-end"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    {policyEndLabel}
                  </label>
                  <input
                    id="cert-policy-end"
                    type="date"
                    placeholder="mm/dd/yyyy"
                    value={policyEnd}
                    onChange={(e) => setPolicyEnd(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 shadow-2xs transition-colors focus:border-slate-400 focus:text-ink focus:outline-hidden"
                  />
                </div>

                {/* Date of your job */}
                <div>
                  <label
                    htmlFor="cert-job-date"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    {jobDateLabel}
                  </label>
                  <input
                    id="cert-job-date"
                    type="date"
                    placeholder="mm/dd/yyyy"
                    value={jobDate}
                    onChange={(e) => setJobDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 shadow-2xs transition-colors focus:border-slate-400 focus:text-ink focus:outline-hidden"
                  />
                </div>

                {/* Type of cover shown */}
                <div>
                  <label
                    htmlFor="cert-cover-type"
                    className="mb-1.5 block text-[11px] font-bold text-ink"
                  >
                    {coverTypeLabel}
                  </label>
                  <div className="relative">
                    <select
                      id="cert-cover-type"
                      value={coverType}
                      onChange={(e) => setCoverType(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                    >
                      {coverOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-[#0B1220] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-slate-800"
              >
                {submitLabel}
              </button>
            </form>

            {/* Right Results / Empty State Panel (5 cols) */}
            <aside className="flex min-h-[214px] w-full flex-col justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 lg:col-span-5">
              {!hasFindings ? (
                <div className="flex flex-col items-center justify-center text-center">
                  <FileText
                    aria-hidden="true"
                    className="h-4 w-4 text-slate-400 stroke-[1.75]"
                  />
                  <p className="mt-2.5 max-w-[240px] text-[11px] leading-relaxed text-slate-400">
                    {emptyStateNote}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-ink">
                      Browser check notes
                    </span>
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="text-[11px] font-medium text-slate-500 underline underline-offset-2 hover:text-ink"
                    >
                      Clear
                    </button>
                  </div>

                  <ul className="space-y-2.5">
                    {result?.findings.map((finding) => {
                      const dotClass =
                        finding.tone === "ok"
                          ? "bg-emerald-600"
                          : finding.tone === "warn"
                            ? "bg-amber-500"
                            : "bg-slate-400";

                      return (
                        <li
                          key={finding.id}
                          className="rounded-xl border border-slate-200/80 bg-white p-3 text-xs"
                        >
                          <div className="flex items-start gap-2 font-bold text-ink">
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
                            />
                            <span>{finding.title}</span>
                          </div>
                          <p className="mt-1 pl-3.5 text-[11px] leading-relaxed text-slate-500">
                            {finding.detail}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
