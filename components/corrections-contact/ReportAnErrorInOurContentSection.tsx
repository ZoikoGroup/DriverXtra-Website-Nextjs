"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { CheckCircle2, ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type ErrorReportPageOption = {
  value: string;
  label: string;
};

export type ContentErrorReportPayload = {
  page: string;
  currentText: string;
  suggestedCorrection: string;
  source: string;
  fileName: string | null;
  fileSizeBytes: number | null;
  email: string;
};

const DEFAULT_PAGE_OPTIONS: ErrorReportPageOption[] = [
  { value: "licensing-and-insurance", label: "Licensing and Insurance" },
  { value: "sponsored-content-policy", label: "Sponsored Content Policy" },
  { value: "methodologies", label: "Methodologies" },
  { value: "regional-reports", label: "Regional Reports" },
  { value: "supply-and-demand", label: "Supply & Demand" },
  { value: "ev-adoption", label: "EV Adoption" },
  { value: "depreciation-and-resale", label: "Depreciation & Resale" },
  { value: "corrections-contact", label: "Corrections / Contact" },
];

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
]);

type ReportAnErrorInOurContentSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  pageLabel?: string;
  pagePlaceholder?: string;
  pageOptions?: ErrorReportPageOption[];
  currentTextLabel?: string;
  currentTextHelp?: ReactNode;
  correctionLabel?: string;
  sourceLabel?: string;
  sourcePlaceholder?: string;
  fileLabel?: string;
  fileHelp?: ReactNode;
  emailLabel?: string;
  submitLabel?: string;
  privacyCaption?: ReactNode;
  submittedMessage?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  onSubmitErrorReport?: (
    payload: ContentErrorReportPayload,
  ) => Promise<void> | void;
  className?: string;
};

export default function ReportAnErrorInOurContentSection({
  id = "report-an-error-in-our-content",
  eyebrow = "Report an error",
  title = "Report an error in our content",
  description,
  pageLabel = "Which page?",
  pagePlaceholder = "Choose",
  pageOptions = DEFAULT_PAGE_OPTIONS,
  currentTextLabel = "What does it say?",
  currentTextHelp = "Quote or describe the specific statement or figure.",
  correctionLabel = "What should it say, and why?",
  sourceLabel = "Source (optional)",
  sourcePlaceholder = "A link or publication",
  fileLabel = "Supporting file (optional)",
  fileHelp = "PDF, JPG or PNG up to 10 MB. Checked before anyone opens it. Don't include personal documents.",
  emailLabel = "Email for updates (optional)",
  submitLabel = "Send",
  privacyCaption = "Your name is never shown in public correction notes.",
  submittedMessage = "Error report logged for editorial review. Your name is never shown in public correction notes.",
  imageSrc = "/images/corrections-contact/2.jpg",
  imageAlt = "Laptop displaying code editor on white desk beside potted plant and yellow mug",
  onSubmitErrorReport,
  className = "bg-white",
}: ReportAnErrorInOurContentSectionProps) {
  const [selectedPage, setSelectedPage] = useState<string>("");
  const [currentText, setCurrentText] = useState<string>("");
  const [suggestedCorrection, setSuggestedCorrection] = useState<string>("");
  const [source, setSource] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [validationError, setValidationError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0] ?? null;
    setFileError("");
    if (submitted) setSubmitted(false);

    if (!picked) {
      setFile(null);
      return;
    }

    if (!ALLOWED_MIME_TYPES.has(picked.type)) {
      setFile(null);
      setFileError("Please attach a PDF, JPG, or PNG file.");
      e.target.value = "";
      return;
    }

    if (picked.size > MAX_FILE_BYTES) {
      setFile(null);
      setFileError("File must be 10 MB or smaller.");
      e.target.value = "";
      return;
    }

    setFile(picked);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (fileError) {
      setValidationError(fileError);
      return;
    }

    if (!currentText.trim() && !suggestedCorrection.trim()) {
      setValidationError(
        "Describe what the page says or what should be corrected.",
      );
      return;
    }

    setValidationError("");
    setIsSubmitting(true);

    try {
      await onSubmitErrorReport?.({
        page: selectedPage,
        currentText: currentText.trim(),
        suggestedCorrection: suggestedCorrection.trim(),
        source: source.trim(),
        fileName: file ? file.name : null,
        fileSizeBytes: file ? file.size : null,
        email: email.trim(),
      });
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedPage("");
    setCurrentText("");
    setSuggestedCorrection("");
    setSource("");
    setFile(null);
    setFileError("");
    setEmail("");
    setValidationError("");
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

        <Reveal delay={85}>
          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Error Submission Form Card (6 cols) */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7 lg:col-span-6"
            >
              {/* Which Page? */}
              <div>
                <label
                  htmlFor="error-report-page"
                  className="mb-1.5 block text-xs font-extrabold text-ink"
                >
                  {pageLabel}
                </label>

                <div className="relative">
                  <select
                    id="error-report-page"
                    value={selectedPage}
                    onChange={(e) => {
                      setSelectedPage(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  >
                    <option value="">{pagePlaceholder}</option>
                    {pageOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* What Does It Say? */}
              <div className="mt-4">
                <label
                  htmlFor="error-report-what-it-says"
                  className="mb-1.5 block text-xs font-extrabold text-ink"
                >
                  {currentTextLabel}
                </label>

                <input
                  id="error-report-what-it-says"
                  type="text"
                  value={currentText}
                  onChange={(e) => {
                    setCurrentText(e.target.value);
                    setValidationError("");
                    if (submitted) setSubmitted(false);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                />

                {currentTextHelp && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                    {currentTextHelp}
                  </p>
                )}
              </div>

              {/* What Should It Say, And Why? */}
              <div className="mt-4">
                <label
                  htmlFor="error-report-what-should-it-say"
                  className="mb-1.5 block text-xs font-extrabold text-ink"
                >
                  {correctionLabel}
                </label>

                <textarea
                  id="error-report-what-should-it-say"
                  rows={3}
                  value={suggestedCorrection}
                  onChange={(e) => {
                    setSuggestedCorrection(e.target.value);
                    setValidationError("");
                    if (submitted) setSubmitted(false);
                  }}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                />
              </div>

              {/* Source (Optional) */}
              <div className="mt-4">
                <label
                  htmlFor="error-report-source"
                  className="mb-1.5 block text-xs font-extrabold text-ink"
                >
                  {sourceLabel}
                </label>

                <input
                  id="error-report-source"
                  type="text"
                  placeholder={sourcePlaceholder}
                  value={source}
                  onChange={(e) => {
                    setSource(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                />
              </div>

              {/* Supporting File (Optional) */}
              <div className="mt-4">
                <label
                  htmlFor="error-report-file"
                  className="mb-1.5 block text-xs font-extrabold text-ink"
                >
                  {fileLabel}
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500 shadow-2xs">
                  <input
                    id="error-report-file"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    onChange={handleFileChange}
                    className="w-full text-[11px] text-slate-600 file:mr-2.5 file:cursor-pointer file:rounded-xs file:border file:border-slate-300 file:bg-slate-100 file:px-2 file:py-0.5 file:text-[11px] file:font-medium file:text-ink hover:file:bg-slate-200/70"
                  />
                </div>

                {fileHelp && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                    {fileHelp}
                  </p>
                )}

                {fileError && (
                  <p
                    role="alert"
                    className="mt-1 text-[11px] font-medium text-red-600"
                  >
                    {fileError}
                  </p>
                )}
              </div>

              {/* Email For Updates (Optional) */}
              <div className="mt-4">
                <label
                  htmlFor="error-report-email"
                  className="mb-1.5 block text-xs font-extrabold text-ink"
                >
                  {emailLabel}
                </label>

                <input
                  id="error-report-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                />
              </div>

              {validationError && (
                <p
                  role="alert"
                  className="mt-3 text-[11px] font-medium text-red-600"
                >
                  {validationError}
                </p>
              )}

              {submitted ? (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 px-4 py-3">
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
                  className="mt-5 rounded-full bg-[#F5B400] px-5 py-2 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400] disabled:opacity-60"
                >
                  {isSubmitting ? "Sending..." : submitLabel}
                </button>
              )}
            </form>

            {/* Right Column: Edge-to-Edge Zero-Padding Workspace Visual + Privacy Caption (6 cols) */}
            <div className="lg:col-span-6">
              {imageSrc && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-slate-900 p-0 m-0 shadow-xs">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-full w-full object-cover p-0 m-0"
                  />
                </div>
              )}

              {privacyCaption && (
                <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
                  {privacyCaption}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
