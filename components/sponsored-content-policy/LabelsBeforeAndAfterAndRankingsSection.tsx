"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import { Check, ChevronDown, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type PreviewLabelTone = "red" | "amber" | "green" | "neutral";

export type ContentPreviewVariant = {
  id: string;
  optionLabel: string;
  badgeText: string;
  badgeTone: PreviewLabelTone;
  cardTitle: string;
  cardCaption: string;
  cardImageSrc?: string;
  cardImageAlt?: string;
  pageHeading?: string;
  pageSublabel?: string;
  pageBody: string;
};

export type RankedComparisonItem = {
  id: string;
  rank: number;
  title: string;
  meta: string;
};

export type RankingRulePoint = {
  id: string;
  type: "allowed" | "prohibited";
  text: string;
};

const DEFAULT_CONTENT_VARIANTS: ContentPreviewVariant[] = [
  {
    id: "advertorial",
    optionLabel: "Advertorial",
    badgeText: "Sponsored — paid for by Example Tyres Ltd",
    badgeTone: "red",
    cardTitle: "How to choose winter tyres",
    cardCaption: "Card in a list — label shown before you click",
    cardImageSrc: "/images/sponsored-content-policy/2.png",
    cardImageAlt:
      "Driver holding steering wheel at dusk with dashboard illuminated",
    pageHeading: "Page it opens",
    pageSublabel:
      "Label repeated at the top of the page, in shares and in embeds",
    pageBody:
      "Written by Example Tyres Ltd. DriverXtra checked it for accuracy and labelling. It isn't independent editorial.",
  },
  {
    id: "paid-placement",
    optionLabel: "Paid placement or display ad",
    badgeText: "Ad",
    badgeTone: "red",
    cardTitle: "Winter alloy wheel clearance",
    cardCaption: "Marked ad slot — label shown before you click",
    pageHeading: "Page it opens",
    pageSublabel: "Advertiser-controlled destination or ad slot",
    pageBody:
      "Provided by the advertiser inside a marked ad slot. Editorial did not write or select this placement.",
  },
  {
    id: "affiliate-link",
    optionLabel: "Affiliate link",
    badgeText: "Affiliate link — we may earn a fee",
    badgeTone: "amber",
    cardTitle: "Best portable tyre inflators tested",
    cardCaption: "Card in a list — affiliate disclosure applies at the link",
    pageHeading: "Page it opens",
    pageSublabel: "Independent editorial review with disclosed affiliate links",
    pageBody:
      "Written by DriverXtra Insights. Affiliate links are marked inline where used; commercial fees do not change our test conclusions.",
  },
  {
    id: "sponsored-event",
    optionLabel: "Sponsored event or webinar",
    badgeText: "Sponsored event — supported by [sponsor]",
    badgeTone: "amber",
    cardTitle: "Fleet workshop safety briefing",
    cardCaption: "Events listing — label shown before you click",
    pageHeading: "Page it opens",
    pageSublabel:
      "Sponsor and editorial roles stated clearly on the event page",
    pageBody:
      "Supported by the named sponsor. Roles and responsibilities for sessions, speakers, and materials are stated on the page.",
  },
  {
    id: "gifted-product",
    optionLabel: "Gifted or loaned product",
    badgeText: "We were given / loaned this by [maker]",
    badgeTone: "amber",
    cardTitle: "Long-term dashcam review: 90 days in",
    cardCaption: "Review card — unit loan disclosed upfront",
    pageHeading: "Page it opens",
    pageSublabel: "Loan/gift disclosure shown at the top of the review",
    pageBody:
      "The maker supplied the unit for testing. Returning or keeping a test unit does not guarantee a positive rating or coverage.",
  },
  {
    id: "editorial",
    optionLabel: "Editorial",
    badgeText: "Editorial",
    badgeTone: "green",
    cardTitle: "How brake fluid moisture affects stopping",
    cardCaption: "Independent editorial card — no sponsor payment",
    pageHeading: "Page it opens",
    pageSublabel: "Produced independently by DriverXtra Insights",
    pageBody:
      "Produced solely by DriverXtra Insights under published editorial standards, free from advertiser control.",
  },
  {
    id: "neutral-directory",
    optionLabel: "Neutral directory entry",
    badgeText: "No label — not paid",
    badgeTone: "green",
    cardTitle: "Regional MOT & service centres",
    cardCaption: "Directory entry listed under fixed non-paid rules",
    pageHeading: "Page it opens",
    pageSublabel: "Structured directory listing governed by fixed rules",
    pageBody:
      "Included according to fixed directory criteria rather than paid placement.",
  },
  {
    id: "seller-listing",
    optionLabel: "Seller listing",
    badgeText: "Listed by [seller]",
    badgeTone: "neutral",
    cardTitle: "OEM brake pad set — front axle",
    cardCaption: "Marketplace listing supplied by the seller",
    pageHeading: "Page it opens",
    pageSublabel: "Seller-supplied listing details on the marketplace",
    pageBody:
      "Specifications, stock, and pricing details are listed by the seller.",
  },
];

const DEFAULT_RANKED_ITEMS: RankedComparisonItem[] = [
  {
    id: "ev-1",
    rank: 1,
    title: "Example Compact EV 58 kWh",
    meta: "ranked by published criteria",
  },
  {
    id: "ev-2",
    rank: 2,
    title: "Example City EV 42 kWh",
    meta: "ranked by published criteria",
  },
  {
    id: "ev-3",
    rank: 3,
    title: "Example Crossover EV 64 kWh",
    meta: "ranked by published criteria",
  },
];

const DEFAULT_RANKING_RULES: RankingRulePoint[] = [
  {
    id: "rule-1",
    type: "allowed",
    text: "Rankings, scores and reviews follow published editorial rules.",
  },
  {
    id: "rule-2",
    type: "allowed",
    text: "Ads only appear in marked slots.",
  },
  {
    id: "rule-3",
    type: "prohibited",
    text: "Advertisers can't pay to move up, see reviews early, or remove criticism.",
  },
  {
    id: "rule-4",
    type: "prohibited",
    text: "Passing ad checks doesn't mean anything is independently verified.",
  },
];

function ToneDotLabel({
  text,
  tone,
}: {
  text: string;
  tone: PreviewLabelTone;
}) {
  const dotClass =
    tone === "red"
      ? "bg-red-600"
      : tone === "amber"
        ? "bg-amber-500"
        : tone === "green"
          ? "bg-emerald-600"
          : "border border-slate-400 bg-transparent";

  const textClass =
    tone === "red"
      ? "text-red-700"
      : tone === "amber"
        ? "text-amber-800"
        : tone === "green"
          ? "text-emerald-700"
          : "text-slate-500";

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${textClass}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
      />
      <span>{text}</span>
    </span>
  );
}

type LabelsBeforeAndAfterAndRankingsSectionProps = {
  id?: string;
  previewEyebrow?: string;
  previewTitle?: ReactNode;
  previewDescription?: ReactNode;
  previewBadgeLabel?: string;
  contentTypeLabel?: string;
  variants?: ContentPreviewVariant[];
  defaultVariantId?: string;
  rankingsEyebrow?: string;
  rankingsTitle?: ReactNode;
  comparisonHeading?: string;
  paidSlotBadge?: string;
  paidSlotTitle?: string;
  paidSlotCaption?: string;
  rankedItems?: RankedComparisonItem[];
  rankingsFootnote?: ReactNode;
  rankingRules?: RankingRulePoint[];
  className?: string;
};

export default function LabelsBeforeAndAfterAndRankingsSection({
  id = "labels-before-and-after-and-rankings",
  previewEyebrow = "What you'll see",
  previewTitle = "Labels before you click — and after",
  previewDescription = "Choose a type to preview the card and the page it opens.",
  previewBadgeLabel = "EXAMPLES",
  contentTypeLabel = "Content type",
  variants = DEFAULT_CONTENT_VARIANTS,
  defaultVariantId = "advertorial",
  rankingsEyebrow = "Rankings",
  rankingsTitle = "Paid placements never change rankings",
  comparisonHeading = 'Example: "Compact EVs compared"',
  paidSlotBadge = "Ad",
  paidSlotTitle = "Example EV Co. — test drive offer",
  paidSlotCaption = "Paid slot — not part of the comparison",
  rankedItems = DEFAULT_RANKED_ITEMS,
  rankingsFootnote = "The ad sits outside the ranked list and doesn't move any result.",
  rankingRules = DEFAULT_RANKING_RULES,
  className = "bg-white",
}: LabelsBeforeAndAfterAndRankingsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(defaultVariantId);

  const activeVariant = useMemo(() => {
    return variants.find((item) => item.id === selectedId) ?? variants[0];
  }, [variants, selectedId]);

  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-20 ${className}`}>
      <div className={container}>
        {/* Part 1: Labels Before You Click — And After */}
        <Reveal delay={40}>
          <SectionTitle eyebrow={previewEyebrow} title={previewTitle} />

          <div className="mt-2 flex flex-wrap items-center gap-2">
            {previewDescription && (
              <p className="text-xs leading-relaxed text-slate-500">
                {previewDescription}
              </p>
            )}
            {previewBadgeLabel && (
              <span className="rounded bg-amber-100/95 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-900 uppercase">
                {previewBadgeLabel}
              </span>
            )}
          </div>
        </Reveal>

        {/* Content Type Selector */}
        <Reveal delay={70}>
          <div className="mt-6 max-w-[230px]">
            <label
              htmlFor="policy-content-type-select"
              className="mb-1.5 block text-[11px] font-bold text-ink"
            >
              {contentTypeLabel}
            </label>
            <div className="relative">
              <select
                id="policy-content-type-select"
                value={activeVariant?.id ?? ""}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3.5 pr-9 text-xs font-medium text-ink shadow-2xs transition-colors focus:border-slate-400 focus:outline-hidden"
              >
                {variants.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.optionLabel}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </Reveal>

        {/* Preview Pair: Card Before Click (5 cols) + Page It Opens (7 cols) */}
        {activeVariant && (
          <Reveal delay={100}>
            <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
              {/* Left Card Preview */}
              <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xs lg:col-span-5">
                {activeVariant.cardImageSrc && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 p-0 m-0">
                    <Image
                      src={activeVariant.cardImageSrc}
                      alt={
                        activeVariant.cardImageAlt ?? activeVariant.cardTitle
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="h-full w-full object-cover p-0 m-0"
                    />
                  </div>
                )}

                <div className="p-5">
                  <ToneDotLabel
                    text={activeVariant.badgeText}
                    tone={activeVariant.badgeTone}
                  />

                  <h3 className="mt-2 text-sm font-extrabold text-ink">
                    {activeVariant.cardTitle}
                  </h3>

                  <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                    {activeVariant.cardCaption}
                  </p>
                </div>
              </article>

              {/* Right Destination Page Preview */}
              <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:col-span-7">
                <div className="border-b border-slate-100 pb-3">
                  <ToneDotLabel
                    text={activeVariant.badgeText}
                    tone={activeVariant.badgeTone}
                  />
                </div>

                {activeVariant.pageHeading && (
                  <h3 className="mt-4 text-xs font-extrabold text-ink">
                    {activeVariant.pageHeading}
                  </h3>
                )}

                {activeVariant.pageSublabel && (
                  <p className="mt-1 text-[11px] text-slate-400">
                    {activeVariant.pageSublabel}
                  </p>
                )}

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {activeVariant.pageBody}
                </p>
              </article>
            </div>
          </Reveal>
        )}

        {/* Part 2: Rankings — Paid Placements Never Change Rankings */}
        <div className="mt-16 pt-2">
          <Reveal delay={40}>
            <SectionTitle eyebrow={rankingsEyebrow} title={rankingsTitle} />
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Example Comparison Card (6 cols) */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6">
                  <p className="text-[11px] font-bold text-ink">
                    {comparisonHeading}
                  </p>

                  {/* Isolated Paid Ad Slot */}
                  <div className="mt-3.5 rounded-2xl border border-dashed border-red-200/90 bg-red-50/45 p-4">
                    <ToneDotLabel text={paidSlotBadge} tone="red" />
                    <div className="mt-1.5 text-xs font-extrabold text-ink">
                      {paidSlotTitle}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {paidSlotCaption}
                    </p>
                  </div>

                  {/* Independent Ranked List */}
                  <ol className="mt-4 space-y-2 text-xs">
                    {rankedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-baseline gap-1.5"
                      >
                        <span className="font-bold text-ink">{item.rank}.</span>
                        <span className="font-bold text-ink">{item.title}</span>
                        <span className="text-[11px] text-slate-400">
                          — {item.meta}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {rankingsFootnote && (
                  <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                    {rankingsFootnote}
                  </p>
                )}
              </div>

              {/* Right Guardrail Checklist (6 cols) */}
              <ul className="space-y-3 pt-1 lg:col-span-6">
                {rankingRules.map((rule) => (
                  <li
                    key={rule.id}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600"
                  >
                    {rule.type === "allowed" ? (
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-emerald-600"
                      />
                    ) : (
                      <X
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-red-500"
                      />
                    )}
                    <span>{rule.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
