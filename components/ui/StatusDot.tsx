export type StatusTone = "green" | "amber" | "muted";

const toneStyle: Record<StatusTone, { text: string; dot: string }> = {
  green: { text: "text-emerald-700", dot: "bg-emerald-600" },
  amber: { text: "text-amber-700", dot: "bg-amber-500" },
  muted: { text: "text-slate-600", dot: "border border-slate-400 bg-transparent" },
};

/** Coloured dot + label, e.g. for availability or verification statuses. */
export default function StatusDot({ tone, label }: { tone: StatusTone; label: string }) {
  const s = toneStyle[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 ${s.text}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`} aria-hidden />
      {label}
    </span>
  );
}
