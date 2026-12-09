"use client";

import { useMemo, type ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import type { ComparableVehicleVersion } from "@/components/vehicle-comparison/Choose2To4VehiclesSection";

export type VehicleSafetyRatingRecord = {
  vehicleId: string;
  programme: string;
  testYear: number;
  adultOccupantPercent: string;
  childOccupantPercent: string;
  vulnerableRoadUsersPercent: string;
  safetyAssistPercent: string;
  starRatingNote: string;
  scopeNote: string;
};

const SAMPLE_SAFETY_RATINGS_BY_VEHICLE_ID: Record<
  string,
  VehicleSafetyRatingRecord
> = {
  "2025-arden-vela-se-15-petrol-6mt-16": {
    vehicleId: "2025-arden-vela-se-15-petrol-6mt-16",
    programme: "Euro NCAP (synthetic reference)",
    testYear: 2024,
    adultOccupantPercent: "82%",
    childOccupantPercent: "85%",
    vulnerableRoadUsersPercent: "74%",
    safetyAssistPercent: "71%",
    starRatingNote: "5-star rating under 2024 protocol (not sorted by stars)",
    scopeNote: "Applies to tested body/safety pack; optional trims may differ.",
  },
  "2025-arden-vela-se-15-hybrid-116-auto-16": {
    vehicleId: "2025-arden-vela-se-15-hybrid-116-auto-16",
    programme: "Euro NCAP (synthetic reference)",
    testYear: 2024,
    adultOccupantPercent: "82%",
    childOccupantPercent: "85%",
    vulnerableRoadUsersPercent: "74%",
    safetyAssistPercent: "71%",
    starRatingNote: "5-star rating under 2024 protocol (not sorted by stars)",
    scopeNote: "Applies to tested body/safety pack; optional trims may differ.",
  },
  "2025-norvik-e-line-sr-58-rwd-18": {
    vehicleId: "2025-norvik-e-line-sr-58-rwd-18",
    programme: "Euro NCAP (synthetic reference)",
    testYear: 2025,
    adultOccupantPercent: "89%",
    childOccupantPercent: "87%",
    vulnerableRoadUsersPercent: "79%",
    safetyAssistPercent: "81%",
    starRatingNote: "5-star rating under 2025 protocol (not sorted by stars)",
    scopeNote: "Tested on base 18-inch wheel specification.",
  },
  "2025-norvik-e-line-sr-58-rwd-19-style": {
    vehicleId: "2025-norvik-e-line-sr-58-rwd-19-style",
    programme: "Euro NCAP (synthetic reference)",
    testYear: 2025,
    adultOccupantPercent: "89%",
    childOccupantPercent: "87%",
    vulnerableRoadUsersPercent: "79%",
    safetyAssistPercent: "81%",
    starRatingNote: "5-star rating under 2025 protocol (not sorted by stars)",
    scopeNote: "Style pack wheel/trim notes shown without rank ordering.",
  },
  "2025-norvik-e-line-lr-77-awd-20": {
    vehicleId: "2025-norvik-e-line-lr-77-awd-20",
    programme: "Euro NCAP (synthetic reference)",
    testYear: 2025,
    adultOccupantPercent: "89%",
    childOccupantPercent: "87%",
    vulnerableRoadUsersPercent: "79%",
    safetyAssistPercent: "81%",
    starRatingNote: "5-star rating under 2025 protocol (not sorted by stars)",
    scopeNote: "Check protocol year before comparing with earlier test years.",
  },
  "2025-arden-vela-gt-15-phev-auto-17": {
    vehicleId: "2025-arden-vela-gt-15-phev-auto-17",
    programme: "Euro NCAP (synthetic reference)",
    testYear: 2024,
    adultOccupantPercent: "82%",
    childOccupantPercent: "85%",
    vulnerableRoadUsersPercent: "74%",
    safetyAssistPercent: "71%",
    starRatingNote: "5-star rating under 2024 protocol (not sorted by stars)",
    scopeNote: "Covers standard safety equipment for tested model line.",
  },
  "2024-arden-vela-se-15-petrol-6mt-16": {
    vehicleId: "2024-arden-vela-se-15-petrol-6mt-16",
    programme: "Euro NCAP (synthetic reference)",
    testYear: 2024,
    adultOccupantPercent: "82%",
    childOccupantPercent: "85%",
    vulnerableRoadUsersPercent: "74%",
    safetyAssistPercent: "71%",
    starRatingNote: "5-star rating under 2024 protocol (not sorted by stars)",
    scopeNote: "2024 test protocol.",
  },
  "2024-norvik-e-line-sr-58-rwd-18": {
    vehicleId: "2024-norvik-e-line-sr-58-rwd-18",
    programme: "Euro NCAP (synthetic reference)",
    testYear: 2023,
    adultOccupantPercent: "87%",
    childOccupantPercent: "86%",
    vulnerableRoadUsersPercent: "76%",
    safetyAssistPercent: "78%",
    starRatingNote: "5-star rating under 2023 protocol (different test year)",
    scopeNote: "Tested under an earlier protocol year — compare carefully.",
  },
};

type SafetyRatingsAndWhatTheyCoverSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  emptyVehiclesNote?: ReactNode;
  recallWarningPrefix?: string;
  recallWarningBody?: ReactNode;
  recallLinkLabel?: string;
  recallLinkHref?: string;
  recallSecondaryLine?: ReactNode;
  selectedVehicles?: ComparableVehicleVersion[];
  ratingsByVehicleId?: Record<string, VehicleSafetyRatingRecord>;
  minVehicles?: number;
  className?: string;
};

export default function SafetyRatingsAndWhatTheyCoverSection({
  id = "safety-ratings-and-what-they-cover",
  eyebrow = "Safety",
  title = "Safety ratings and what they cover",
  description = "Ratings from different test years aren't directly comparable, so we don't sort by stars.",
  emptyVehiclesNote = "Choose at least 2 vehicles first.",
  recallWarningPrefix = "Recalls haven't been checked.",
  recallWarningBody = "This comparison can't tell you whether a specific car has an open recall. Check with its registration on",
  recallLinkLabel = "GOV.UK — check a vehicle recall",
  recallLinkHref = "https://www.gov.uk/check-vehicle-recalls",
  recallSecondaryLine = "History, condition and finance eligibility are also separate checks.",
  selectedVehicles = [],
  ratingsByVehicleId = SAMPLE_SAFETY_RATINGS_BY_VEHICLE_ID,
  minVehicles = 2,
  className = "bg-[#F6F8FB]",
}: SafetyRatingsAndWhatTheyCoverSectionProps) {
  const hasEnoughVehicles = selectedVehicles.length >= minVehicles;

  const hasMixedTestYears = useMemo(() => {
    if (!hasEnoughVehicles) return false;
    const years = new Set(
      selectedVehicles
        .map((v) => ratingsByVehicleId[v.id]?.testYear)
        .filter((y): y is number => typeof y === "number"),
    );
    return years.size > 1;
  }, [hasEnoughVehicles, selectedVehicles, ratingsByVehicleId]);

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

        {/* Minimum Vehicles Status Line */}
        {!hasEnoughVehicles && emptyVehiclesNote && (
          <Reveal delay={75}>
            <p className="mt-7 text-[11px] leading-relaxed text-slate-400">
              {emptyVehiclesNote}
            </p>
          </Reveal>
        )}

        {/* Side-by-Side Safety Coverage Table when >= minVehicles selected */}
        {hasEnoughVehicles && (
          <Reveal delay={85}>
            <div className="mt-7 overflow-x-auto rounded-3xl border border-slate-200/80 bg-white shadow-2xs">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/50">
                    <th
                      scope="col"
                      className="w-44 px-5 py-4 text-[11px] font-bold text-slate-500"
                    >
                      Safety aspect
                    </th>
                    {selectedVehicles.map((vehicle) => (
                      <th
                        key={vehicle.id}
                        scope="col"
                        className="px-5 py-4 align-top"
                      >
                        <div className="text-xs font-extrabold text-ink">
                          {vehicle.year} {vehicle.make} {vehicle.model}
                        </div>
                        <div className="mt-0.5 text-[11px] font-normal leading-snug text-slate-500">
                          {vehicle.trimSpec}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200/80 text-xs">
                  <tr>
                    <th
                      scope="row"
                      className="px-5 py-3.5 text-[11px] font-bold text-slate-600"
                    >
                      Test year &amp; basis
                    </th>
                    {selectedVehicles.map((vehicle) => {
                      const rec = ratingsByVehicleId[vehicle.id];
                      return (
                        <td
                          key={vehicle.id}
                          className="px-5 py-3.5 font-medium text-ink"
                        >
                          {rec
                            ? `${rec.testYear} · ${rec.programme}`
                            : "Synthetic reference"}
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="px-5 py-3.5 text-[11px] font-bold text-slate-600"
                    >
                      Adult &amp; child occupant
                    </th>
                    {selectedVehicles.map((vehicle) => {
                      const rec = ratingsByVehicleId[vehicle.id];
                      return (
                        <td
                          key={vehicle.id}
                          className="px-5 py-3.5 font-medium text-ink"
                        >
                          {rec
                            ? `Adult ${rec.adultOccupantPercent} · Child ${rec.childOccupantPercent}`
                            : "—"}
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="px-5 py-3.5 text-[11px] font-bold text-slate-600"
                    >
                      Vulnerable road users &amp; assist
                    </th>
                    {selectedVehicles.map((vehicle) => {
                      const rec = ratingsByVehicleId[vehicle.id];
                      return (
                        <td
                          key={vehicle.id}
                          className="px-5 py-3.5 font-medium text-ink"
                        >
                          {rec
                            ? `VRU ${rec.vulnerableRoadUsersPercent} · Safety Assist ${rec.safetyAssistPercent}`
                            : "—"}
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <th
                      scope="row"
                      className="px-5 py-3.5 text-[11px] font-bold text-slate-600"
                    >
                      What it covers
                    </th>
                    {selectedVehicles.map((vehicle) => {
                      const rec = ratingsByVehicleId[vehicle.id];
                      return (
                        <td
                          key={vehicle.id}
                          className="px-5 py-3.5 text-[11px] leading-relaxed text-slate-600"
                        >
                          {rec ? (
                            <>
                              <div className="font-bold text-ink">
                                {rec.starRatingNote}
                              </div>
                              <div className="mt-0.5 text-slate-500">
                                {rec.scopeNote}
                              </div>
                            </>
                          ) : (
                            "—"
                          )}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>

            {hasMixedTestYears && (
              <p className="mt-3 text-[11px] font-medium text-amber-800">
                Selected vehicles include different test years — protocols and
                weightings changed across test years.
              </p>
            )}
          </Reveal>
        )}

        {/* Recall & Separate Checks Notice Banner */}
        <Reveal delay={110}>
          <div
            role="note"
            className={`${
              hasEnoughVehicles ? "mt-5" : "mt-7"
            } flex items-start gap-2.5 rounded-2xl border border-amber-300/80 bg-amber-50/75 px-4 py-3.5`}
          >
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2] text-amber-700"
            />

            <div className="text-[11px] leading-relaxed text-slate-700">
              <p>
                <strong className="font-extrabold text-ink">
                  {recallWarningPrefix}
                </strong>{" "}
                {recallWarningBody}{" "}
                <a
                  href={recallLinkHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-400 underline-offset-2 transition-colors hover:text-ink hover:decoration-ink"
                >
                  {recallLinkLabel}
                </a>
                .
              </p>

              {recallSecondaryLine && (
                <p className="mt-0.5 text-slate-600">{recallSecondaryLine}</p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
