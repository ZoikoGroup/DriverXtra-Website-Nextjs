"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, ChevronDown, RotateCcw } from "lucide-react";
import { regions } from "@/lib/region";
import { reporterRoles, rightTypes } from "./data";
import { borderFor, errorText, formCard, ghostBtn, inputBase, label, makeRef, submitBtn } from "./formStyles";

type Field = "role" | "right" | "registration" | "territory" | "listings" | "description" | "declaration";
type Errors = Partial<Record<Field, string>>;

const MAX_LISTINGS = 20;

/** Intellectual-property notice for rights holders and their agents. Demo only — nothing is sent. */
export default function IpNoticeForm() {
  const [v, setV] = useState({ role: "", right: "", registration: "", territory: "", listings: "", description: "" });
  const [declaration, setDeclaration] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ ref: string; count: number } | null>(null);

  const listingIds = v.listings
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const needsRegistration = v.right.startsWith("Registered");

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Errors = {};
    if (!v.role) e.role = "Choose one.";
    if (!v.right) e.right = "Choose a right type.";
    if (needsRegistration && !v.registration.trim()) e.registration = "Enter the registration number.";
    if (!v.territory) e.territory = "Choose a territory.";
    if (!listingIds.length) e.listings = "Add at least one listing ID.";
    else if (listingIds.length > MAX_LISTINGS) e.listings = `Up to ${MAX_LISTINGS} listing IDs per notice — you've added ${listingIds.length}.`;
    if (v.description.trim().length < 20) e.description = "Describe the alleged infringement for these items (at least 20 characters).";
    if (!declaration) e.declaration = "Confirm the declaration to submit.";
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`ip-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setSent({ ref: makeRef("IP"), count: listingIds.length });
  };

  const reset = () => {
    setV({ role: "", right: "", registration: "", territory: "", listings: "", description: "" });
    setDeclaration(false);
    setErrors({});
    setSent(null);
  };

  if (sent) {
    return (
      <div className={`${formCard} mt-8 animate-fade-up`} role="status">
        <p className="flex items-center gap-2 text-[16px] font-bold text-ink">
          <CheckCircle2 className="h-5 w-5 animate-pop text-emerald-600" /> Notice ready — reference {sent.ref}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
          This is a demo, so nothing was sent. A real notice covering {sent.count} listing{sent.count > 1 ? "s" : ""} in {v.territory} would be reviewed against the evidence. Takedown
          isn&apos;t immediate or guaranteed, and each seller would be told and could respond.
        </p>
        <button type="button" onClick={reset} className={`${ghostBtn} mt-5`}>
          <RotateCcw className="h-4 w-4" /> Start a new notice
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className={`${formCard} mt-8`}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SelectField id="ip-role" text="You are" value={v.role} onChange={set("role")} options={reporterRoles} error={errors.role} />
        <SelectField id="ip-right" text="Right type" value={v.right} onChange={set("right")} options={rightTypes} error={errors.right} />
        <FieldWrap id="ip-registration" text={needsRegistration || !v.right ? "Registration number" : "Registration number (optional)"} error={errors.registration}>
          <input
            id="ip-registration"
            value={v.registration}
            onChange={set("registration")}
            aria-invalid={!!errors.registration}
            className={`${inputBase} ${borderFor(!!errors.registration)} mt-1.5 h-11`}
          />
        </FieldWrap>
        <SelectField id="ip-territory" text="Territory" value={v.territory} onChange={set("territory")} options={regions.map((r) => r.name)} error={errors.territory} />
      </div>

      <FieldWrap
        id="ip-listings"
        text={`Listing IDs (one per line, up to ${MAX_LISTINGS})`}
        error={errors.listings}
        hint={listingIds.length ? `${listingIds.length} of ${MAX_LISTINGS}` : undefined}
        className="mt-4"
      >
        <textarea
          id="ip-listings"
          rows={3}
          value={v.listings}
          onChange={set("listings")}
          placeholder={"LST-4821\nLST-4822"}
          aria-invalid={!!errors.listings}
          className={`${inputBase} ${borderFor(!!errors.listings)} mt-1.5 resize-y py-2.5 font-mono text-[13px]`}
        />
      </FieldWrap>

      <FieldWrap id="ip-description" text="Describe the alleged infringement for these items" error={errors.description} className="mt-4">
        <textarea
          id="ip-description"
          rows={3}
          value={v.description}
          onChange={set("description")}
          aria-invalid={!!errors.description}
          className={`${inputBase} ${borderFor(!!errors.description)} mt-1.5 resize-y py-2.5`}
        />
      </FieldWrap>

      <label
        className={`group mt-4 flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3 text-[13px] text-ink transition-colors hover:border-ink ${errors.declaration ? "border-red-500" : "border-slate-200"}`}
      >
        <input
          id="ip-declaration"
          type="checkbox"
          checked={declaration}
          onChange={(e) => {
            setDeclaration(e.target.checked);
            setErrors((er) => ({ ...er, declaration: undefined }));
          }}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#0b1220]"
        />
        I&apos;m authorized to act for the rights holder, and I believe in good faith this use isn&apos;t authorized.
      </label>
      {errors.declaration && <p className={errorText}>{errors.declaration}</p>}

      <button type="submit" className={submitBtn}>
        Submit notice
      </button>
    </form>
  );
}

function FieldWrap({ id, text, error, hint, className = "", children }: { id: string; text: string; error?: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={`${label} flex justify-between gap-2`}>
        {text}
        {hint && <span className="font-normal text-slate-500">{hint}</span>}
      </label>
      {children}
      {error && <p className={errorText}>{error}</p>}
    </div>
  );
}

function SelectField({
  id,
  text,
  value,
  onChange,
  options,
  error,
}: {
  id: string;
  text: string;
  value: string;
  onChange: (e: { target: { value: string } }) => void;
  options: string[];
  error?: string;
}) {
  return (
    <FieldWrap id={id} text={text} error={error}>
      <span className="relative mt-1.5 block">
        <select id={id} value={value} onChange={onChange} aria-invalid={!!error} className={`${inputBase} ${borderFor(!!error)} h-11 cursor-pointer appearance-none pr-9`}>
          <option value="">Choose</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
    </FieldWrap>
  );
}
