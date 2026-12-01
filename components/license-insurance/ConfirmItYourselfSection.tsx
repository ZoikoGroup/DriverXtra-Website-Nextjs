"use client";

import { useMemo, type ReactNode } from "react";
import { Check, ExternalLink } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type OfficialLookupSource = {
  id: string;
  title: string;
  issuerName: string;
  href: string;
  notes?: string;
};

export type CountryLookupSourcesMap = Record<string, OfficialLookupSource[]>;

const DEFAULT_SOURCES_BY_COUNTRY: CountryLookupSourcesMap = {
  uk: [
    {
      id: "uk-companies-house",
      title: "Companies House register",
      issuerName: "UK Government",
      href: "https://find-and-update.company-information.service.gov.uk/",
      notes: "Check registered business name, status, and officers.",
    },
    {
      id: "uk-gov-mot-service",
      title: "MOT testing and garage guidance",
      issuerName: "GOV.UK",
      href: "https://www.gov.uk/getting-an-mot",
      notes: "Official guidance and authorised testing references.",
    },
  ],
  us: [
    {
      id: "us-nhtsa-recalls",
      title: "NHTSA safety & regulatory resources",
      issuerName: "U.S. Department of Transportation",
      href: "https://www.nhtsa.gov/",
      notes: "Federal vehicle safety and regulatory lookup.",
    },
    {
      id: "us-state-business-lookup",
      title: "State business & licensing portals",
      issuerName: "State / Municipal Authorities",
      href: "https://www.usa.gov/state-consumer",
      notes: "Check state or local licensing and consumer directories.",
    },
  ],
  in: [
    {
      id: "in-parivahan",
      title: "Parivahan transport portal",
      issuerName: "Ministry of Road Transport and Highways",
      href: "https://parivahan.gov.in/",
      notes: "Official transport and vehicle compliance portal.",
    },
    {
      id: "in-mca",
      title: "Ministry of Corporate Affairs registry",
      issuerName: "Government of India",
      href: "https://www.mca.gov.in/",
      notes: "Check registered company or LLP details.",
    },
  ],
  eu: [
    {
      id: "eu-e-justice-business",
      title: "European e-Justice business registers",
      issuerName: "European Union",
      href: "https://e-justice.europa.eu/",
      notes:
        "Access national business and official register portals across EU member states.",
    },
  ],
};

const DEFAULT_PROVIDER_QUESTIONS: string[] = [
  "Which licence covers this exact work, and where can I look it up?",
  "Does your insurance cover my vehicle while it's in your care?",
  "Can you send a current certificate showing your business name and dates?",
];

type ConfirmItYourselfSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  selectedCountry?: string;
  emptyCountryNote?: ReactNode;
  sourcesByCountry?: CountryLookupSourcesMap;
  questionsHeading?: string;
  questions?: string[];
  className?: string;
};

export default function ConfirmItYourselfSection({
  id = "confirm-it-yourself",
  eyebrow = "Official sources",
  title = "Confirm it yourself",
  description = "Look up the provider with the issuing body. Links are to official sources and may change.",
  selectedCountry = "",
  emptyCountryNote = "Choose a country above to see official lookup sources.",
  sourcesByCountry = DEFAULT_SOURCES_BY_COUNTRY,
  questionsHeading = "Questions to ask the provider",
  questions = DEFAULT_PROVIDER_QUESTIONS,
  className = "bg-[#F6F8FB]",
}: ConfirmItYourselfSectionProps) {
  const activeSources = useMemo(() => {
    if (!selectedCountry) return [];
    return sourcesByCountry[selectedCountry] ?? [];
  }, [selectedCountry, sourcesByCountry]);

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
          {/* Country-Dependent Official Lookup Sources */}
          <div className="mt-6">
            {!selectedCountry ? (
              emptyCountryNote && (
                <p className="text-[11px] leading-relaxed text-slate-400">
                  {emptyCountryNote}
                </p>
              )
            ) : activeSources.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {activeSources.map((source) => (
                  <a
                    key={source.id}
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs transition-all duration-200 hover:border-slate-300 hover:bg-slate-50/50"
                  >
                    <div>
                      <div className="text-xs font-bold text-ink group-hover:underline">
                        {source.title}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                        {source.issuerName}
                      </div>
                      {source.notes && (
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                          {source.notes}
                        </p>
                      )}
                    </div>

                    <ExternalLink
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-ink"
                    />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-[11px] leading-relaxed text-slate-400">
                No official lookup sources configured for the selected country
                yet.
              </p>
            )}
          </div>

          {/* Questions to Ask the Provider */}
          <div className="mt-6">
            <h3 className="text-xs font-extrabold text-ink">
              {questionsHeading}
            </h3>

            <ul className="mt-2.5 space-y-2">
              {questions.map((question, idx) => (
                <li
                  key={`${idx}-${question}`}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-emerald-600"
                  />
                  <span>{question}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
