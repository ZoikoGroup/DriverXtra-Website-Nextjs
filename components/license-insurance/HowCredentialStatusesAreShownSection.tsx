import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type CredentialStatusTone =
  | "current"
  | "renewal-due"
  | "pending"
  | "neutral"
  | "expired";

export type CredentialStatusRow = {
  id: string;
  label: string;
  meaning: string;
  tone: CredentialStatusTone;
};

const DEFAULT_CREDENTIAL_STATUS_ROWS: CredentialStatusRow[] = [
  {
    id: "checked-current",
    label: "Checked — current",
    meaning: "Confirmed with the issuer for a stated place, service and date.",
    tone: "current",
  },
  {
    id: "checked-renewal-due-soon",
    label: "Checked — renewal due soon",
    meaning: "Still current, but expiry is close.",
    tone: "renewal-due",
  },
  {
    id: "pending-review",
    label: "Pending review",
    meaning: "Evidence supplied; the issuer hasn't confirmed yet.",
    tone: "pending",
  },
  {
    id: "not-checked",
    label: "Not checked",
    meaning: "No one has confirmed it. This doesn't mean they don't have it.",
    tone: "neutral",
  },
  {
    id: "not-required-here",
    label: "Not required here",
    meaning:
      "No licence is needed for this work in this place, based on the source shown.",
    tone: "neutral",
  },
  {
    id: "expired",
    label: "Expired",
    meaning: "The dates have passed.",
    tone: "expired",
  },
  {
    id: "cant-confirm-right-now",
    label: "Can't confirm right now",
    meaning:
      "The issuer couldn't be reached, so no current assurance is shown.",
    tone: "neutral",
  },
];

function StatusBadgeLabel({
  label,
  tone,
}: {
  label: string;
  tone: CredentialStatusTone;
}) {
  if (tone === "current") {
    return (
      <span className="inline-flex items-center gap-2 font-bold text-emerald-700">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "renewal-due") {
    return (
      <span className="inline-flex items-center gap-2 font-bold text-amber-800">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "pending") {
    return (
      <span className="inline-flex items-center gap-2 font-bold text-amber-800">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "expired") {
    return (
      <span className="inline-flex items-center gap-2 font-bold text-red-700">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-red-600"
        />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 font-bold text-slate-700">
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-slate-400"
      />
      <span>{label}</span>
    </span>
  );
}

type HowCredentialStatusesAreShownSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  rows?: CredentialStatusRow[];
  className?: string;
};

export default function HowCredentialStatusesAreShownSection({
  id = "how-credential-statuses-are-shown",
  eyebrow = "Status labels",
  title = "How credential statuses are shown",
  description = "Every status has words, not just a colour.",
  rows = DEFAULT_CREDENTIAL_STATUS_ROWS,
  className = "bg-[#F6F8FB]",
}: HowCredentialStatusesAreShownSectionProps) {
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
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-600">
                  <th scope="col" className="w-[34%] py-3 pr-6 font-bold">
                    Label
                  </th>
                  <th scope="col" className="py-3 font-bold">
                    Meaning
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/80 border-b border-slate-200/80 text-xs">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-middle transition-colors hover:bg-slate-50/50"
                  >
                    <td className="py-3.5 pr-6 whitespace-nowrap">
                      <StatusBadgeLabel label={row.label} tone={row.tone} />
                    </td>

                    <td className="py-3.5 leading-relaxed text-slate-600">
                      {row.meaning}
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
