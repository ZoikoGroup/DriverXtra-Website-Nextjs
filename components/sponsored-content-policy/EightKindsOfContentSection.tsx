import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type ContentLabelTone = "red" | "amber" | "green" | "neutral";

export type ContentKindRow = {
  id: string;
  type: string;
  label: string;
  tone: ContentLabelTone;
  whoControls: string;
  where: string;
};

const DEFAULT_CONTENT_KIND_ROWS: ContentKindRow[] = [
  {
    id: "advertorial",
    type: "Advertorial",
    label: "Sponsored — paid for by [advertiser]",
    tone: "red",
    whoControls: "The advertiser, checked by us for accuracy",
    where: "Article pages, clearly separated",
  },
  {
    id: "paid-placement-or-display-ad",
    type: "Paid placement or display ad",
    label: "Ad",
    tone: "red",
    whoControls: "The advertiser",
    where: "Marked ad slots only",
  },
  {
    id: "affiliate-link",
    type: "Affiliate link",
    label: "Affiliate link — we may earn a fee",
    tone: "amber",
    whoControls: "Editorial (the link doesn't change what we write)",
    where: "Inline, at the link itself",
  },
  {
    id: "sponsored-event-or-webinar",
    type: "Sponsored event or webinar",
    label: "Sponsored event — supported by [sponsor]",
    tone: "amber",
    whoControls: "Shared — roles stated on the page",
    where: "Events pages",
  },
  {
    id: "gifted-or-loaned-product",
    type: "Gifted or loaned product",
    label: "We were given / loaned this by [maker]",
    tone: "amber",
    whoControls: "Editorial",
    where: "Top of the review",
  },
  {
    id: "editorial",
    type: "Editorial",
    label: "Editorial",
    tone: "green",
    whoControls: "DriverXtra Insights only",
    where: "Everywhere",
  },
  {
    id: "neutral-directory-entry",
    type: "Neutral directory entry",
    label: "No label — not paid",
    tone: "green",
    whoControls: "Listed by fixed rules",
    where: "Directories",
  },
  {
    id: "seller-listing",
    type: "Seller listing",
    label: "Listed by [seller]",
    tone: "neutral",
    whoControls: "The seller",
    where: "Marketplace listings",
  },
];

function ContentLabelIndicator({
  label,
  tone,
}: {
  label: string;
  tone: ContentLabelTone;
}) {
  if (tone === "red") {
    return (
      <span className="inline-flex items-start gap-2 font-medium text-red-700">
        <span
          aria-hidden="true"
          className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-red-600"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "amber") {
    return (
      <span className="inline-flex items-start gap-2 font-medium text-amber-800">
        <span
          aria-hidden="true"
          className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "green") {
    return (
      <span className="inline-flex items-start gap-2 font-medium text-emerald-700">
        <span
          aria-hidden="true"
          className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
        />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-start gap-2 font-medium text-slate-500">
      <span
        aria-hidden="true"
        className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-slate-400"
      />
      <span>{label}</span>
    </span>
  );
}

type EightKindsOfContentSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  rows?: ContentKindRow[];
  className?: string;
};

export default function EightKindsOfContentSection({
  id = "eight-kinds-of-content",
  eyebrow = "Types",
  title = "Eight kinds of content — eight different labels",
  description = 'Market-specific wording will be confirmed by legal review. "Sponsored" alone may not be enough everywhere.',
  rows = DEFAULT_CONTENT_KIND_ROWS,
  className = "bg-[#F6F8FB]",
}: EightKindsOfContentSectionProps) {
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

        <Reveal delay={90}>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-600">
                  <th scope="col" className="w-[24%] py-3 pr-6 font-bold">
                    Type
                  </th>
                  <th scope="col" className="w-[26%] py-3 pr-6 font-bold">
                    Label you&apos;ll see
                  </th>
                  <th scope="col" className="w-[28%] py-3 pr-6 font-bold">
                    Who controls the content
                  </th>
                  <th scope="col" className="w-[22%] py-3 font-bold">
                    Where
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/80 border-b border-slate-200/80 text-xs">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-slate-50/50"
                  >
                    <td className="py-3.5 pr-6 font-medium text-slate-700">
                      {row.type}
                    </td>

                    <td className="py-3.5 pr-6">
                      <ContentLabelIndicator
                        label={row.label}
                        tone={row.tone}
                      />
                    </td>

                    <td className="py-3.5 pr-6 leading-relaxed text-slate-600">
                      {row.whoControls}
                    </td>

                    <td className="py-3.5 leading-relaxed text-slate-600">
                      {row.where}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
