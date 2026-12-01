"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type CountryOption = {
  value: string;
  label: string;
};

export type ServiceOption = {
  value: string;
  label: string;
};

export type ApplicabilityPointer = {
  id: string;
  title: string;
  detail: string;
};

export type ApplicabilityGuidanceRule = {
  countries?: string[]; // empty or omitted means all countries
  services?: string[]; // empty or omitted means all services
  summary: string;
  pointers: ApplicabilityPointer[];
};

const DEFAULT_COUNTRIES: CountryOption[] = [
  { value: "uk", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "in", label: "India" },
  { value: "eu", label: "European Union" },
];

const DEFAULT_SERVICES: ServiceOption[] = [
  { value: "maintenance-repair", label: "Maintenance & Repair" },
  { value: "diagnostics", label: "Diagnostics" },
  { value: "body-paint", label: "Body & Paint" },
  { value: "glass-calibration", label: "Glass & ADAS Calibration" },
  { value: "towing-recovery", label: "Towing & Roadside Recovery" },
];

const DEFAULT_APPLICABILITY_RULES: ApplicabilityGuidanceRule[] = [
  {
    services: ["glass-calibration"],
    summary:
      "ADAS sensor calibration and windscreen work may require calibrated tooling, manufacturer procedures, and documented checks depending on local rules.",
    pointers: [
      {
        id: "calibration-records",
        title: "Calibration documentation",
        detail:
          "Ask whether post-installation calibration or alignment records are provided for driver-assistance cameras or radar.",
      },
      {
        id: "policy-scope",
        title: "Credential scope",
        detail:
          "Confirm whether listed insurance or licensing covers glass replacement, calibration, or road-test activity in your area.",
      },
    ],
  },
  {
    services: ["towing-recovery"],
    summary:
      "Recovery and roadside operators are often subject to specific vehicle class permissions, operator licensing, and liability cover rules.",
    pointers: [
      {
        id: "recovery-class",
        title: "Vehicle & recovery class",
        detail:
          "Check that the operator's equipment and cover match your vehicle weight, drivetrain, and road environment.",
      },
      {
        id: "roadside-terms",
        title: "Dispatch & liability terms",
        detail:
          "Confirm whether recovery is pre-arranged via insurer/breakdown cover or direct-billed before work starts.",
      },
    ],
  },
  {
    summary:
      "General pointers only — local licensing, trade registration, and insurance terms vary by jurisdiction, work scope, and provider policy.",
    pointers: [
      {
        id: "verify-scope",
        title: "Check exact work & cover scope",
        detail:
          "A credential or policy summary does not automatically confirm every sub-task, specialist equipment check, or legal ruling.",
      },
      {
        id: "confirm-current-status",
        title: "Check dates & exclusions",
        detail:
          "Confirm whether a credential or policy has active dates, exclusions, or jurisdiction limits before booking.",
      },
    ],
  },
];

type WhatMayApplyToYourJobSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  countryLabel?: string;
  countryPlaceholder?: string;
  serviceLabel?: string;
  servicePlaceholder?: string;
  incompleteNote?: ReactNode;
  countries?: CountryOption[];
  services?: ServiceOption[];
  rules?: ApplicabilityGuidanceRule[];
  onSelectionChange?: (selection: { country: string; service: string }) => void;
  className?: string;
};

export default function WhatMayApplyToYourJobSection({
  id = "what-may-apply-to-your-job",
  eyebrow = "Applicability",
  title = "What may apply to your job",
  description = "Licensing depends on the work and the place. Choose both for general pointers — never a legal ruling.",
  countryLabel = "Country",
  countryPlaceholder = "Choose a country",
  serviceLabel = "Service",
  servicePlaceholder = "Choose a service",
  incompleteNote = "Choose a country and a service. Applicability is unknown until both are set.",
  countries = DEFAULT_COUNTRIES,
  services = DEFAULT_SERVICES,
  rules = DEFAULT_APPLICABILITY_RULES,
  onSelectionChange,
  className = "bg-white",
}: WhatMayApplyToYourJobSectionProps) {
  const [country, setCountry] = useState<string>("");
  const [service, setService] = useState<string>("");

  const bothSelected = country !== "" && service !== "";

  const matchedRule = useMemo(() => {
    if (!bothSelected) return null;

    const specificMatch = rules.find((rule) => {
      const countryOk =
        !rule.countries ||
        rule.countries.length === 0 ||
        rule.countries.includes(country);
      const serviceOk =
        !rule.services ||
        rule.services.length === 0 ||
        rule.services.includes(service);
      const hasConstraint =
        (rule.countries && rule.countries.length > 0) ||
        (rule.services && rule.services.length > 0);

      return Boolean(hasConstraint && countryOk && serviceOk);
    });

    if (specificMatch) return specificMatch;

    return (
      rules.find(
        (rule) =>
          (!rule.countries || rule.countries.length === 0) &&
          (!rule.services || rule.services.length === 0),
      ) ?? null
    );
  }, [bothSelected, country, service, rules]);

  const handleCountryChange = (nextCountry: string) => {
    setCountry(nextCountry);
    onSelectionChange?.({ country: nextCountry, service });
  };

  const handleServiceChange = (nextService: string) => {
    setService(nextService);
    onSelectionChange?.({ country, service: nextService });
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
          <div className="mt-7 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7">
            <div className="flex flex-wrap items-end gap-4">
              {/* Country Selector */}
              <div className="w-full sm:w-44">
                <label
                  htmlFor="applicability-country"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  {countryLabel}
                </label>

                <div className="relative">
                  <select
                    id="applicability-country"
                    value={country}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  >
                    <option value="">{countryPlaceholder}</option>
                    {countries.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* Service Selector */}
              <div className="w-full sm:w-44">
                <label
                  htmlFor="applicability-service"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  {serviceLabel}
                </label>

                <div className="relative">
                  <select
                    id="applicability-service"
                    value={service}
                    onChange={(e) => handleServiceChange(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
                  >
                    <option value="">{servicePlaceholder}</option>
                    {services.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            </div>

            {bothSelected && matchedRule && (
              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-xs leading-relaxed text-slate-600">
                  {matchedRule.summary}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {matchedRule.pointers.map((pointer) => (
                    <div
                      key={pointer.id}
                      className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4"
                    >
                      <h3 className="text-xs font-bold text-ink">
                        {pointer.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                        {pointer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {!bothSelected && incompleteNote && (
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              {incompleteNote}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
