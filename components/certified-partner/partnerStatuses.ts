export type PartnerStatus = {
  dot: string;
  badge: string;
  text: string;
  rows: [string, string][];
  note?: string;
};

const NOTE = "Doesn't guarantee a vehicle, payment or repair outcome, and isn't an official accreditation.";

export const PARTNER_STATUSES: Record<string, PartnerStatus> = {
  Active: {
    dot: "#4ade80",
    badge: "Certified Partner — Servicing and diagnostics",
    text: "This organization currently meets DriverXtra programme criteria for the services and locations shown. It does not guarantee an individual transaction.",
    rows: [
      ["Services covered", "Servicing, Diagnostics"],
      ["Locations covered", "Leeds, York"],
      ["Effective", "14 Oct 2026 – 14 Oct 2027"],
      ["Last checked", "5 Nov 2026"],
      ["Criteria", "CP-DEMO-1.0"],
      ["Relationship", "Has a commercial agreement with DriverXtra. This doesn't affect whether criteria are met."],
    ],
    note: NOTE,
  },
  "Scope restricted": {
    dot: "#f5b400",
    badge: "Certified Partner — Servicing only, Leeds",
    text: "Only some of this organization's services or locations currently meet the criteria. Only those shown are covered.",
    rows: [
      ["Services covered", "Servicing"],
      ["Locations covered", "Leeds"],
      ["Not currently covered", "Diagnostics, York"],
      ["Effective", "14 Oct 2026 – 14 Oct 2027"],
      ["Last checked", "5 Nov 2026"],
    ],
    note: NOTE,
  },
  "Renewal in progress": {
    dot: "#f5b400",
    badge: "Certified Partner — Renewal in progress",
    text: "The current period is still in effect while renewal is checked. It ends on the date shown unless renewed.",
    rows: [
      ["Services covered", "Servicing, Diagnostics"],
      ["Locations covered", "Leeds, York"],
      ["Effective", "14 Dec 2025 – 14 Dec 2026"],
      ["Renewal started", "20 Nov 2026"],
    ],
    note: NOTE,
  },
  Inactive: {
    dot: "#9aa4bb",
    badge: "",
    text: "This organization has a record, but no certified period is in effect. No badge is shown.",
    rows: [["Status", "No period in effect"], ["Last checked", "5 Nov 2026"]],
  },
  Expired: {
    dot: "#e5792f",
    badge: "Certification expired",
    text: "The period ended and wasn't renewed. A badge shown elsewhere is no longer valid.",
    rows: [["Effective", "14 Oct 2024 – 14 Oct 2025"], ["Expired", "14 Oct 2025"]],
  },
  Withdrawn: {
    dot: "#d33a3a",
    badge: "Status withdrawn",
    text: "DriverXtra withdrew this status. Don't rely on a badge shown elsewhere.",
    rows: [["Withdrawn", "2 Nov 2026"], ["Effective", "Ended on withdrawal"]],
  },
  "Can't confirm": {
    dot: "#9aa4bb",
    badge: "Can't confirm",
    text: "We can't confirm this status right now. Don't rely on a badge shown elsewhere until it can be checked.",
    rows: [["Result", "Unable to confirm"]],
  },
};
