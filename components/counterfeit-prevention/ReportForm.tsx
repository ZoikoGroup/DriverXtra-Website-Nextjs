"use client";

import { useState, type FormEvent } from "react";
import { Check, CheckCircle2, RotateCcw } from "lucide-react";
import { concerns } from "./data";
import { borderFor, errorText, formCard, ghostBtn, inputBase, label, makeRef, submitBtn } from "./formStyles";

type Errors = Partial<Record<"concern" | "listing" | "notice" | "photos" | "email", string>>;

const photoTypes = ["image/jpeg", "image/png"];

/** Buyer report for a suspected counterfeit, misleading brand claim or unsafe part. Demo only — nothing is sent. */
export default function ReportForm() {
  const [concern, setConcern] = useState("");
  const [listing, setListing] = useState("");
  const [order, setOrder] = useState("");
  const [notice, setNotice] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [contact, setContact] = useState(false);
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);
  const [fileKey, setFileKey] = useState(0);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!concern) e.concern = "Choose a concern.";
    if (!listing.trim()) e.listing = "Enter the listing link or ID.";
    if (notice.trim().length < 10) e.notice = "Tell us a little about what you noticed (at least 10 characters).";
    if (photos.length > 5) e.photos = "Add up to 5 photos.";
    else if (photos.some((p) => !photoTypes.includes(p.type))) e.photos = "Photos must be JPG or PNG.";
    if (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address.";
    return e;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`report-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setSent(makeRef("CF"));
  };

  const reset = () => {
    setConcern("");
    setListing("");
    setOrder("");
    setNotice("");
    setPhotos([]);
    setContact(false);
    setEmail("");
    setErrors({});
    setSent(null);
    setFileKey((k) => k + 1);
  };

  if (sent) {
    return (
      <div className={`${formCard} mt-8 animate-fade-up`} role="status">
        <p className="flex items-center gap-2 text-[16px] font-bold text-ink">
          <CheckCircle2 className="h-5 w-5 animate-pop text-emerald-600" /> Report ready — reference {sent}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
          This is a demo, so nothing was sent. A real report would go to a reviewer. The listing wouldn&apos;t be marked as counterfeit just because it was reported.
        </p>
        <ul className="mt-4 space-y-1.5 text-[13px] text-ink">
          <li className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> Concern: {concerns.find((c) => c.id === concern)?.label}
          </li>
          <li className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> Listing: {listing}
          </li>
          {photos.length > 0 && (
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {photos.length} photo{photos.length > 1 ? "s" : ""} to be checked privately
            </li>
          )}
          <li className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {contact ? `We'd contact you at ${email}` : "No contact requested"}
          </li>
        </ul>
        <button type="button" onClick={reset} className={`${ghostBtn} mt-5`}>
          <RotateCcw className="h-4 w-4" /> Report something else
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className={`${formCard} mt-8`}>
      <fieldset aria-describedby="report-concern-hint">
        <legend className={label}>What&apos;s the concern?</legend>
        <div className="mt-2 space-y-1">
          {concerns.map((c, i) => (
            <label key={c.id} className="group flex cursor-pointer items-center gap-3 rounded-lg px-1 py-1.5 text-[13px] text-ink transition-colors hover:bg-slate-50">
              <input
                id={i === 0 ? "report-concern" : undefined}
                type="radio"
                name="concern"
                value={c.id}
                checked={concern === c.id}
                onChange={() => {
                  setConcern(c.id);
                  setErrors((e) => ({ ...e, concern: undefined }));
                }}
                className="h-4 w-4 cursor-pointer accent-[#0b1220]"
              />
              {c.label}
            </label>
          ))}
        </div>
        <p id="report-concern-hint" className={errors.concern ? errorText : "mt-1.5 text-[12px] text-slate-500"}>
          {errors.concern ?? "Choose the closest match — you don't need to be sure."}
        </p>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="report-listing" className={label}>
            Listing link or ID
          </label>
          <input
            id="report-listing"
            value={listing}
            onChange={(e) => setListing(e.target.value)}
            placeholder="e.g. LST-4821"
            aria-invalid={!!errors.listing}
            aria-describedby={errors.listing ? "report-listing-error" : undefined}
            className={`${inputBase} ${borderFor(!!errors.listing)} mt-1.5 h-11`}
          />
          {errors.listing && (
            <p id="report-listing-error" className={errorText}>
              {errors.listing}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="report-order" className={label}>
            Order reference (optional)
          </label>
          <input id="report-order" value={order} onChange={(e) => setOrder(e.target.value)} className={`${inputBase} ${borderFor(false)} mt-1.5 h-11`} />
        </div>
      </div>

      <label htmlFor="report-notice" className={`${label} mt-4`}>
        What did you notice?
      </label>
      <textarea
        id="report-notice"
        rows={3}
        value={notice}
        onChange={(e) => setNotice(e.target.value)}
        aria-invalid={!!errors.notice}
        aria-describedby="report-notice-hint"
        className={`${inputBase} ${borderFor(!!errors.notice)} mt-1.5 resize-y py-2.5`}
      />
      <p id="report-notice-hint" className={errors.notice ? errorText : "mt-1.5 text-[11px] text-slate-500"}>
        {errors.notice ?? "For example packaging, markings, price or how it performed."}
      </p>

      <label htmlFor="report-photos" className={`${label} mt-4`}>
        Photos (optional)
      </label>
      <input
        key={fileKey}
        id="report-photos"
        type="file"
        multiple
        accept=".jpg,.jpeg,.png"
        onChange={(e) => {
          setPhotos(Array.from(e.target.files ?? []));
          setErrors((er) => ({ ...er, photos: undefined }));
        }}
        aria-invalid={!!errors.photos}
        aria-describedby="report-photos-hint"
        className={`${inputBase} ${borderFor(!!errors.photos)} mt-1.5 cursor-pointer py-2 text-[13px] file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-[13px] file:font-semibold file:text-ink hover:file:bg-brand`}
      />
      <p id="report-photos-hint" className={errors.photos ? errorText : "mt-1.5 text-[11px] text-slate-500"}>
        {errors.photos ?? "Photos are checked privately before anyone sees them. Hide faces and number plates. Up to 5, JPG or PNG."}
      </p>

      <label className="group mt-4 flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-3 text-[13px] text-ink transition-colors hover:border-ink">
        <input type="checkbox" checked={contact} onChange={(e) => setContact(e.target.checked)} className="h-4 w-4 cursor-pointer accent-[#0b1220]" />
        Contact me about this report (optional)
      </label>
      {contact && (
        <div className="mt-3 animate-fade-up">
          <label htmlFor="report-email" className={label}>
            Email
          </label>
          <input
            id="report-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            className={`${inputBase} ${borderFor(!!errors.email)} mt-1.5 h-11 sm:max-w-sm`}
          />
          {errors.email && <p className={errorText}>{errors.email}</p>}
        </div>
      )}

      <p className="mt-4 text-[11px] text-slate-500">We share only the information needed to resolve the report.</p>
      <button type="submit" className={submitBtn}>
        Send report
      </button>
    </form>
  );
}
