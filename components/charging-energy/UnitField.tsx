"use client";

type Props = {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  error?: string;
  /** Show the unit before the number (for £). */
  prefix?: boolean;
  /** Extra text before the number, when the unit goes after it (e.g. "£" … "per hour"). */
  before?: string;
};

/** Number input with its unit inside the field, an optional hint and an inline error. */
export default function UnitField({ id, label, unit, value, onChange, hint, error, prefix, before }: Props) {
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-[12px] font-semibold text-ink">
        {label}
      </label>
      <div
        className={`mt-1.5 flex h-11 items-center rounded-lg border bg-white px-3 transition-colors focus-within:ring-2 focus-within:ring-brand/40 hover:border-ink ${
          error ? "border-red-400" : "border-slate-300"
        }`}
      >
        {before && (
          <span className="mr-1 shrink-0 text-[11px] text-slate-500" aria-hidden>
            {before}
          </span>
        )}
        <input
          id={id}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`w-full min-w-0 bg-transparent text-sm text-ink outline-none ${prefix ? "order-2" : ""}`}
        />
        <span className={`shrink-0 text-[11px] text-slate-500 ${prefix ? "order-1 mr-1" : "ml-1"}`} aria-hidden>
          {unit}
        </span>
      </div>
      {error ? (
        <p id={`${id}-err`} className="mt-1 text-[11px] font-medium text-red-600">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1 text-[11px] leading-snug text-slate-500">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/** Parse a user-typed number; empty → null, invalid → NaN. */
export function parse(s: string): number | null {
  const t = s.replace(/[£,%\s]/g, "");
  if (!t) return null;
  return Number(t);
}
