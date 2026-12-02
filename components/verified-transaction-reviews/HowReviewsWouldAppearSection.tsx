"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Check, ChevronDown, Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type ReviewSortOption =
  | "most-recent"
  | "highest-rating"
  | "lowest-rating";

export type ProviderReviewResponse = {
  providerName: string;
  body: string;
  reportHref?: string;
};

export type SampleReviewEntry = {
  id: string;
  reviewerName: string;
  dateLabel: string;
  rating: 1 | 2 | 3 | 4 | 5;
  serviceCategory: string;
  verifiedMetaText: string;
  body: string;
  reportHref?: string;
  providerResponse?: ProviderReviewResponse;
};

export type RatingBreakdownBar = {
  stars: 1 | 2 | 3 | 4 | 5;
  label: string;
  count: number;
};

type HowReviewsWouldAppearSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  providerName?: string;
  badgeLabel?: string;
  averageRating?: number;
  maxRating?: number;
  summaryCaption?: string;
  ratingBars?: RatingBreakdownBar[];
  reliabilityNote?: string;
  reviews?: SampleReviewEntry[];
  onReportReview?: (review: SampleReviewEntry) => void;
  onReportResponse?: (review: SampleReviewEntry) => void;
  className?: string;
};

const DEFAULT_RATING_BARS: RatingBreakdownBar[] = [
  { stars: 5, label: "5 star", count: 2 },
  { stars: 4, label: "4 star", count: 1 },
  { stars: 3, label: "3 star", count: 1 },
  { stars: 2, label: "2 star", count: 1 },
  { stars: 1, label: "1 star", count: 0 },
];

const DEFAULT_SAMPLE_REVIEWS: SampleReviewEntry[] = [
  {
    id: "rev-sam-k",
    reviewerName: "Sam K.",
    dateLabel: "28 Oct 2026",
    rating: 5,
    serviceCategory: "Maintenance & Repair",
    verifiedMetaText:
      "Verified transaction: Maintenance & Repair, October 2026 (source: provider job record)",
    body: "Clear quote before starting and the car was ready when promised. Explained what was urgent and what could wait.",
    reportHref: "#report-review-sam-k",
    providerResponse: {
      providerName: "Example Auto Care",
      body: "Thanks Sam — glad the explanation helped.",
      reportHref: "#report-response-sam-k",
    },
  },
  {
    id: "rev-priya-m",
    reviewerName: "Priya M.",
    dateLabel: "19 Oct 2026",
    rating: 4,
    serviceCategory: "Diagnostics",
    verifiedMetaText:
      "Verified transaction: Diagnostics, October 2026 (source: provider job record)",
    body: "Found the fault quickly. The final bill was a little higher than the first estimate, but they called before doing extra work.",
    reportHref: "#report-review-priya-m",
  },
  {
    id: "rev-j-oneill",
    reviewerName: "J. O'Neill",
    dateLabel: "2 Oct 2026",
    rating: 2,
    serviceCategory: "Maintenance & Repair",
    verifiedMetaText:
      "Verified transaction: Maintenance & Repair, October 2026 (source: provider job record)",
    body: "Work was fine but I waited two days longer than agreed and had to chase for updates.",
    reportHref: "#report-review-j-oneill",
    providerResponse: {
      providerName: "Example Auto Care",
      body: "We're sorry about the delay and the lack of updates. We've changed how we notify customers about parts delays.",
      reportHref: "#report-response-j-oneill",
    },
  },
  {
    id: "rev-alex-t",
    reviewerName: "Alex T.",
    dateLabel: "14 Sept 2026",
    rating: 5,
    serviceCategory: "Diagnostics",
    verifiedMetaText:
      "Verified transaction: Diagnostics, September 2026 (source: provider job record)",
    body: "Honest — told me the warning light was a loose sensor connector and didn't charge for a repair I didn't need.",
    reportHref: "#report-review-alex-t",
  },
  {
    id: "rev-morgan-l",
    reviewerName: "Morgan L.",
    dateLabel: "30 Aug 2026",
    rating: 3,
    serviceCategory: "Maintenance & Repair",
    verifiedMetaText:
      "Verified transaction: Maintenance & Repair, August 2026 (source: provider job record)",
    body: "Decent service, average price. Booking took a few calls.",
    reportHref: "#report-review-morgan-l",
  },
];

function StarRatingRow({
  rating,
  sizeClass = "h-3.5 w-3.5",
}: {
  rating: number;
  sizeClass?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-0.5 text-[#F5B400]"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const filled = starIndex <= Math.round(rating);
        return (
          <Star
            key={starIndex}
            className={`${sizeClass} ${
              filled
                ? "fill-[#F5B400] text-[#F5B400]"
                : "fill-transparent text-slate-300"
            }`}
          />
        );
      })}
    </span>
  );
}

export default function HowReviewsWouldAppearSection({
  id = "how-reviews-would-appear",
  eyebrow = "Example",
  title = "How reviews would appear",
  providerName = "Example Auto Care",
  badgeLabel = "SYNTHETIC EXAMPLE",
  averageRating = 3.8,
  maxRating = 5,
  summaryCaption = "5 published verified-transaction reviews · 1 Aug – 6 Nov 2026 · source: example job records",
  ratingBars = DEFAULT_RATING_BARS,
  reliabilityNote = "Too few reviews to be a reliable picture. Read the individual reviews.",
  reviews = DEFAULT_SAMPLE_REVIEWS,
  onReportReview,
  onReportResponse,
  className = "bg-[#F6F8FB]",
}: HowReviewsWouldAppearSectionProps) {
  const [ratingFilter, setRatingFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<ReviewSortOption>("most-recent");

  const serviceOptions = useMemo(() => {
    const unique = Array.from(new Set(reviews.map((r) => r.serviceCategory)));
    return unique;
  }, [reviews]);

  const maxBarCount = useMemo(() => {
    return Math.max(1, ...ratingBars.map((b) => b.count));
  }, [ratingBars]);

  const filteredReviews = useMemo(() => {
    const matches = reviews.filter((rev) => {
      if (ratingFilter !== "all" && rev.rating !== Number(ratingFilter)) {
        return false;
      }
      if (serviceFilter !== "all" && rev.serviceCategory !== serviceFilter) {
        return false;
      }
      return true;
    });

    const sorted = [...matches];
    if (sortBy === "highest-rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "lowest-rating") {
      sorted.sort((a, b) => a.rating - b.rating);
    }
    return sorted;
  }, [reviews, ratingFilter, serviceFilter, sortBy]);

  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-20 ${className}`}>
      <div className={container}>
        {/* Section Header + Provider Example Badge */}
        <Reveal delay={40}>
          <SectionTitle eyebrow={eyebrow} title={title} />

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-600">
              {providerName}
            </span>
            {badgeLabel && (
              <span className="rounded bg-amber-100/95 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-900 uppercase">
                {badgeLabel}
              </span>
            )}
          </div>
        </Reveal>

        {/* 12-Column Layout: Left Rating Summary Card (4 cols) + Right Filter & Reviews Feed (8 cols) */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Summary Score & Star Distribution Card */}
          <Reveal delay={70} className="lg:col-span-4">
            <aside className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold tracking-tight text-ink">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  out of {maxRating}
                </span>
              </div>

              {summaryCaption && (
                <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                  {summaryCaption}
                </p>
              )}

              {/* 5-Star to 1-Star Horizontal Distribution */}
              <div className="mt-5 space-y-2.5">
                {ratingBars.map((bar) => {
                  const widthPercent = Math.round(
                    (bar.count / maxBarCount) * 100,
                  );

                  return (
                    <div
                      key={bar.stars}
                      className="grid grid-cols-[44px_1fr_18px] items-center gap-2.5 text-[11px]"
                    >
                      <span className="font-bold text-ink">{bar.label}</span>

                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#0B1220] transition-all duration-300"
                          style={{
                            width:
                              bar.count > 0
                                ? `${Math.max(widthPercent, 14)}%`
                                : "0%",
                          }}
                        />
                      </div>

                      <span className="text-right font-medium text-slate-500">
                        {bar.count}
                      </span>
                    </div>
                  );
                })}
              </div>

              {reliabilityNote && (
                <p className="mt-5 text-[11px] leading-relaxed text-slate-400">
                  {reliabilityNote}
                </p>
              )}
            </aside>
          </Reveal>

          {/* Right Column: Filter Controls + Count + Review Cards */}
          <div className="space-y-4 lg:col-span-8">
            <Reveal delay={90}>
              <div className="flex flex-wrap items-end gap-3">
                {/* Rating Filter */}
                <div className="w-full sm:w-36">
                  <label
                    htmlFor="reviews-filter-rating"
                    className="mb-1 block text-[11px] font-bold text-ink"
                  >
                    Rating
                  </label>
                  <div className="relative">
                    <select
                      id="reviews-filter-rating"
                      value={ratingFilter}
                      onChange={(e) => setRatingFilter(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="all">All ratings</option>
                      <option value="5">5 stars</option>
                      <option value="4">4 stars</option>
                      <option value="3">3 stars</option>
                      <option value="2">2 stars</option>
                      <option value="1">1 star</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                {/* Service Filter */}
                <div className="w-full sm:w-40">
                  <label
                    htmlFor="reviews-filter-service"
                    className="mb-1 block text-[11px] font-bold text-ink"
                  >
                    Service
                  </label>
                  <div className="relative">
                    <select
                      id="reviews-filter-service"
                      value={serviceFilter}
                      onChange={(e) => setServiceFilter(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="all">All services</option>
                      {serviceOptions.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                {/* Sort Control */}
                <div className="w-full sm:w-36">
                  <label
                    htmlFor="reviews-sort-order"
                    className="mb-1 block text-[11px] font-bold text-ink"
                  >
                    Sort
                  </label>
                  <div className="relative">
                    <select
                      id="reviews-sort-order"
                      value={sortBy}
                      onChange={(e) =>
                        setSortBy(e.target.value as ReviewSortOption)
                      }
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-medium text-ink shadow-2xs focus:border-slate-400 focus:outline-hidden"
                    >
                      <option value="most-recent">Most recent</option>
                      <option value="highest-rating">Highest rating</option>
                      <option value="lowest-rating">Lowest rating</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-slate-500">
                {filteredReviews.length}{" "}
                {filteredReviews.length === 1 ? "review" : "reviews"} shown
              </p>
            </Reveal>

            {/* Review Cards */}
            {filteredReviews.length === 0 ? (
              <div className="rounded-3xl border border-slate-200/80 bg-slate-50/60 p-8 text-center">
                <p className="text-xs font-bold text-ink">
                  No reviews match the selected filters.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredReviews.map((review, index) => (
                  <Reveal key={review.id} delay={index * 35}>
                    <article className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-xs sm:p-6">
                      {/* Header Row: Stars + Reviewer Name + Date */}
                      <div className="flex flex-wrap items-center gap-2">
                        <StarRatingRow rating={review.rating} />
                        <span className="text-xs font-extrabold text-ink">
                          {review.reviewerName}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {review.dateLabel}
                        </span>
                      </div>

                      {/* Verified Transaction Line */}
                      <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                        <Check className="h-3.5 w-3.5 shrink-0 stroke-[2.5] text-emerald-600" />
                        <span>{review.verifiedMetaText}</span>
                      </p>

                      {/* Review Body */}
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                        {review.body}
                      </p>

                      {/* Centered Report Review Link */}
                      <div className="mt-3 text-center">
                        {onReportReview ? (
                          <button
                            type="button"
                            onClick={() => onReportReview(review)}
                            className="text-[11px] font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700"
                          >
                            Report this review
                          </button>
                        ) : (
                          <a
                            href={review.reportHref ?? `#report-${review.id}`}
                            className="text-[11px] font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700"
                          >
                            Report this review
                          </a>
                        )}
                      </div>

                      {/* Optional Separate Provider Response Box */}
                      {review.providerResponse && (
                        <div className="mt-4 rounded-2xl bg-slate-50/90 p-4">
                          <div className="text-[11px] font-bold text-slate-700">
                            Response from {review.providerResponse.providerName}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {review.providerResponse.body}
                          </p>
                          <div className="mt-2.5">
                            {onReportResponse ? (
                              <button
                                type="button"
                                onClick={() => onReportResponse(review)}
                                className="text-[11px] font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700"
                              >
                                Report this response
                              </button>
                            ) : (
                              <a
                                href={
                                  review.providerResponse.reportHref ??
                                  `#report-response-${review.id}`
                                }
                                className="text-[11px] font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700"
                              >
                                Report this response
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
