"use client";

import { useState } from "react";
import {
  EXAMPLE_MILEAGE_ROWS,
  type ScenarioKey,
  type VinMatchKey,
} from "./data";

function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: "green" | "amber" | "neutral" | "red";
}) {
  const dotClass =
    tone === "green"
      ? "bg-[#0F7B55]"
      : tone === "amber"
        ? "bg-[#C98200]"
        : tone === "red"
          ? "bg-[#B42318]"
          : "border border-[#98A2B3] bg-white";

  const textClass =
    tone === "green"
      ? "text-[#0F7B55]"
      : tone === "amber"
        ? "text-[#7A5200]"
        : tone === "red"
          ? "text-[#B42318]"
          : "text-[#4A5670]";

  return (
    <span className={`inline-flex items-center gap-[5px] text-[14px] leading-[21.7px] ${textClass}`}>
      <i
        aria-hidden="true"
        className={`inline-block size-[8px] shrink-0 rounded-[4px] ${dotClass}`}
      />
      <span>{label}</span>
    </span>
  );
}

export function VehicleHistoryReportExample() {
  const [scenario, setScenario] = useState<ScenarioKey>("full");
  const [vinMatch, setVinMatch] = useState<VinMatchKey>("match");
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const scenarioOptions: { key: ScenarioKey; label: string }[] = [
    { key: "full", label: "Full" },
    { key: "partial", label: "Partial" },
    { key: "disagree", label: "Sources disagree" },
  ];

  const vinOptions: { key: VinMatchKey; label: string }[] = [
    { key: "match", label: "Matches listing" },
    { key: "mismatch", label: "Doesn't match" },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-[12px] pt-[20px] sm:grid-cols-2 lg:grid-cols-6">
        <fieldset className="rounded-[12px] border border-[#D7DEE8] bg-white px-[13px] pt-[10px] pb-[11px]">
          <legend className="px-[4px] text-[16px] font-bold leading-[24.8px] text-[#172033]">
            Scenario
          </legend>
          <div className="flex flex-wrap items-stretch gap-[8px]" role="radiogroup" aria-label="Scenario">
            {scenarioOptions.map((opt) => {
              const active = scenario === opt.key;
              return (
                <label key={opt.key} className="cursor-pointer">
                  <input
                    type="radio"
                    name="vhScenario"
                    value={opt.key}
                    checked={active}
                    onChange={() => setScenario(opt.key)}
                    suppressHydrationWarning
                    className="sr-only"
                  />
                  <span
                    style={{ fontWeight: 650 }}
                    className={`inline-flex items-center rounded-full border px-[16px] pt-[8.77px] pb-[10.23px] text-[14.5px] leading-[22.48px] transition-colors ${
                      active
                        ? "border-[#0B1220] bg-[#0B1220] text-white"
                        : "border-[#D7DEE8] bg-white text-[#172033] hover:border-[#0B1220]"
                    }`}
                  >
                    {opt.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="rounded-[12px] border border-[#D7DEE8] bg-white px-[13px] pt-[10px] pb-[11px]">
          <legend className="px-[4px] text-[16px] font-bold leading-[24.8px] text-[#172033]">
            VIN
          </legend>
          <div className="flex flex-wrap items-stretch gap-[8px]" role="radiogroup" aria-label="VIN">
            {vinOptions.map((opt) => {
              const active = vinMatch === opt.key;
              return (
                <label key={opt.key} className="cursor-pointer">
                  <input
                    type="radio"
                    name="vhVin"
                    value={opt.key}
                    checked={active}
                    onChange={() => setVinMatch(opt.key)}
                    suppressHydrationWarning
                    className="sr-only"
                  />
                  <span
                    style={{ fontWeight: 650 }}
                    className={`inline-flex items-center rounded-full border px-[16px] pt-[8.77px] pb-[10.23px] text-[14.5px] leading-[22.48px] transition-colors ${
                      active
                        ? "border-[#0B1220] bg-[#0B1220] text-white"
                        : "border-[#D7DEE8] bg-white text-[#172033] hover:border-[#0B1220]"
                    }`}
                  >
                    {opt.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <article className="flex w-full flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[20px]">
        <header className="flex flex-wrap items-start justify-between gap-[10px]">
          <div className="flex flex-col gap-[2px]">
            <h3 className="flex flex-wrap items-center gap-[6px] pb-[0.95px]">
              <span className="text-[17.8px] font-bold leading-[20.97px] tracking-[-0.021em] text-[#172033]">
                2019 Example Hatchback 1.0
              </span>
              <span className="inline-flex items-center rounded-[4px] border border-dashed border-[#C9A227] bg-[#FFF3C4] px-[7px] py-[2px] text-[10.3px] font-extrabold leading-[11.76px] tracking-[0.051em] text-[#6A4A00] uppercase">
                Example
              </span>
            </h3>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              VIN WVW•••••••••••4821 · report revision 3 · checked 6 Nov 2026, 08:00 UK time
            </p>
          </div>

          <p className="pt-[3.11px]">
            {vinMatch === "match" ? (
              <span className="inline-flex items-center gap-[5px] text-[16px] leading-[24.8px] text-[#0F7B55]">
                <i
                  aria-hidden="true"
                  className="inline-block size-[8px] shrink-0 rounded-[4px] bg-[#0F7B55]"
                />
                <span>VIN matches the listing and decode</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-[5px] text-[16px] leading-[24.8px] text-[#B42318]">
                <i
                  aria-hidden="true"
                  className="inline-block size-[8px] shrink-0 rounded-[4px] bg-[#B42318]"
                />
                <span>VIN does not match the listing</span>
              </span>
            )}
          </p>
        </header>

        <p className="pt-[10px] text-[13px] leading-[20.15px] text-[#667085]">
          {scenario === "full" && (
            <>
              <strong className="font-bold">Report ready.</strong> Sections show exactly what was checked.
            </>
          )}
          {scenario === "partial" && (
            <>
              <strong className="font-bold">Partial report.</strong> Some sources could not be reached or were not covered.
            </>
          )}
          {scenario === "disagree" && (
            <>
              <strong className="font-bold">Sources disagree.</strong> Two sources reported conflicting details — verify before buying.
            </>
          )}
        </p>

        <div className="grid grid-cols-1 gap-[10px] lg:grid-cols-2">
          {/* 1. Title and registration */}
          <section className="flex flex-col gap-[6px] rounded-[12px] border border-[#D7DEE8] px-[14px] pt-[11px] pb-[12px]">
            <h4
              id="vs-title"
              className="text-[13.9px] font-bold leading-[16.8px] tracking-[-0.0216em] text-[#172033]"
            >
              Title and registration
            </h4>
            <div>
              {scenario === "disagree" ? (
                <StatusPill label="Record reported" tone="amber" />
              ) : (
                <StatusPill label="No record reported" tone="neutral" />
              )}
            </div>
            <p className="text-[14px] font-normal leading-[21.7px] text-[#172033]">
              {scenario === "disagree"
                ? "Registry A shows clear status; Registry B notes an unconfirmed administrative hold (6 Nov 2026)."
                : "No title brand reported by sources queried as of 6 Nov 2026, 08:00."}
            </p>
          </section>

          {/* 2. Mileage */}
          <section className="flex flex-col gap-[5.3px] rounded-[12px] border border-[#D7DEE8] px-[14px] pt-[11px] pb-[12px]">
            <h4
              id="vs-miles"
              className="text-[13.9px] font-bold leading-[16.8px] tracking-[-0.0216em] text-[#172033]"
            >
              Mileage
            </h4>
            <div className="pt-[1.35px]">
              <StatusPill label="Checked" tone="green" />
            </div>
            <div className="w-full overflow-x-auto pt-[0.71px]">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#D7DEE8]">
                    <th className="px-[10px] py-[9.5px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                      Date
                    </th>
                    <th className="px-[10px] py-[9.5px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                      Reading
                    </th>
                    <th className="px-[10px] py-[9.5px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                      Source
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {EXAMPLE_MILEAGE_ROWS.map((row) => {
                    const isAnom = Boolean(row.anomalyNote);
                    return (
                      <tr
                        key={row.date}
                        className={`border-b border-[#D7DEE8] ${isAnom ? "bg-[#FFF6DD]" : ""}`}
                      >
                        <th
                          scope="row"
                          className="px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                        >
                          {row.date}
                        </th>
                        <td className="px-[10px] py-[10px] align-top text-[13.5px] font-normal leading-[20.93px] text-[#172033]">
                          <div>{row.reading}</div>
                          {row.anomalyNote && (
                            <span className="mt-[0.5px] inline-flex items-center gap-[5px] text-[13.5px] leading-[20.93px] text-[#7A5200]">
                              <i
                                aria-hidden="true"
                                className="inline-block size-[8px] shrink-0 rounded-[4px] bg-[#C98200]"
                              />
                              <span>{row.anomalyNote}</span>
                            </span>
                          )}
                        </td>
                        <td className="px-[10px] py-[10px] align-top text-[13.5px] font-normal leading-[20.93px] text-[#172033]">
                          {row.source}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-[14px] font-normal leading-[21.7px] text-[#667085]">
              One reading is lower than the one before. That&apos;s a reason to ask questions — not
              <br className="hidden sm:inline" /> proof of tampering.
            </p>
          </section>

          {/* 3. Accident and damage */}
          <section className="flex flex-col gap-[5.3px] rounded-[12px] border border-[#D7DEE8] px-[14px] pt-[11px] pb-[12px]">
            <h4
              id="vs-acc"
              className="text-[14.1px] font-bold leading-[16.8px] tracking-[-0.0213em] text-[#172033]"
            >
              Accident and damage
            </h4>
            <div className="pt-[1.35px]">
              {scenario === "partial" ? (
                <StatusPill label="Not covered" tone="neutral" />
              ) : (
                <StatusPill label="Record reported" tone="amber" />
              )}
            </div>
            <p className="text-[14px] font-normal leading-[21.7px] text-[#172033]">
              {scenario === "partial" ? (
                "No insurer or accident source was checked for this example."
              ) : (
                <>
                  1 incident reported: rear damage, 2023 (insurer source). Extent and repair quality
                  <br className="hidden sm:inline" /> aren&apos;t known.
                </>
              )}
            </p>
          </section>

          {/* 4. Theft */}
          <section className="flex flex-col gap-[6px] rounded-[12px] border border-[#D7DEE8] px-[14px] pt-[11px] pb-[12px]">
            <h4
              id="vs-theft"
              className="text-[13.9px] font-bold leading-[16.8px] tracking-[-0.0216em] text-[#172033]"
            >
              Theft
            </h4>
            <div>
              {scenario === "partial" ? (
                <StatusPill label="Source unavailable" tone="red" />
              ) : (
                <StatusPill label="No record reported" tone="neutral" />
              )}
            </div>
            <p className="text-[14px] font-normal leading-[21.7px] text-[#172033]">
              {scenario === "partial"
                ? "The theft register could not be reached at check time. Nothing is assumed."
                : "No theft record reported by sources queried as of 6 Nov 2026."}
            </p>
          </section>

          {/* 5. Recalls */}
          <section className="flex flex-col gap-[5.4px] rounded-[12px] border border-[#D7DEE8] px-[14px] pt-[11px] pb-[12px]">
            <h4
              id="vs-recall"
              className="text-[13.9px] font-bold leading-[16.8px] tracking-[-0.0216em] text-[#172033]"
            >
              Recalls
            </h4>
            <div className="pt-[1.25px]">
              <StatusPill label="Checked" tone="green" />
            </div>
            <p className="text-[14px] font-normal leading-[21.7px] text-[#172033]">
              Recall check: no open recall found for this VIN with the official UK source, checked
              <br className="hidden sm:inline" /> 6 Nov 2026.
            </p>
            <p className="pt-[0.59px] text-[14px] font-normal leading-[21.7px] text-[#667085]">
              Recall status can change.{" "}
              <a
                href="https://www.gov.uk/check-vehicle-recall"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#172033]"
              >
                Check again with GOV.UK
              </a>
            </p>
          </section>
        </div>

        {/* Sources and methodology */}
        <div className="rounded-[12px] border border-[#D7DEE8] bg-white">
          <button
            type="button"
            onClick={() => setSourcesOpen((v) => !v)}
            aria-expanded={sourcesOpen}
            suppressHydrationWarning
            className="flex w-full cursor-pointer items-center justify-between gap-4 px-[14px] py-[12px] text-left"
          >
            <span className="text-[15px] font-bold leading-[23.25px] text-[#172033]">
              Sources and methodology
            </span>
            <span className="grid size-[24px] shrink-0 place-items-center rounded-[12px] border border-[#D7DEE8] text-[16px] font-extrabold leading-none text-[#172033]">
              {sourcesOpen ? "−" : "+"}
            </span>
          </button>
          {sourcesOpen && (
            <div className="border-t border-[#D7DEE8] px-[14px] py-[12px] text-[13.5px] leading-[21px] text-[#4A5670]">
              Each section displays only the specific sources queried, their coverage scope, and the exact timestamp of the check. Unavailable or uncovered categories are labelled explicitly rather than reported as clear.
            </div>
          )}
        </div>

        <p className="pt-[10px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
          This isn&apos;t a guarantee of the vehicle&apos;s condition. Get an independent inspection.
        </p>
      </article>
    </>
  );
}

export function SellerChallengeDemo() {
  const [signedIn, setSignedIn] = useState(false);

  if (signedIn) {
    return (
      <div className="flex flex-col items-start gap-[12px]">
        <div className="w-full rounded-[12px] border border-[#D7DEE8] bg-white p-[16px]">
          <p className="text-[14px] font-bold leading-[21.7px] text-[#172033]">
            Demo prototype: Seller signed in
          </p>
          <p className="mt-[4px] text-[13px] font-normal leading-[20.15px] text-[#4A5670]">
            Nothing is submitted in this prototype. In production, you could update your listing&apos;s VIN or attach supporting evidence to challenge a third-party record.
          </p>
        </div>
        <button
          id="vhSign"
          type="button"
          onClick={() => setSignedIn(false)}
          suppressHydrationWarning
          style={{ fontWeight: 650 }}
          className="cursor-pointer rounded-full border border-[#D7DEE8] bg-white px-[20px] py-[10px] text-[15px] leading-[23.25px] text-[#0B1220] transition-colors hover:border-[#0B1220]"
        >
          Sign out (demo)
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-[14px]">
      <p className="text-[16px] font-normal leading-[24.8px] text-[#172033]">
        Sign in as the listing&apos;s seller to correct a VIN or challenge a record.
      </p>
      <button
        id="vhSign"
        type="button"
        onClick={() => setSignedIn(true)}
        suppressHydrationWarning
        style={{ fontWeight: 650 }}
        className="cursor-pointer rounded-full bg-[#F5B400] px-[20px] py-[10px] text-[15px] leading-[23.25px] text-[#0B1220] transition-colors hover:bg-[#e5a800]"
      >
        Sign in as seller (demo)
      </button>
    </div>
  );
}
