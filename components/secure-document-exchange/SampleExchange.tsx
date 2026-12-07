"use client";

import { useEffect, useId, useState } from "react";
import { Ban, Check, ChevronDown, Clock, Eye, FileText, Loader2, Lock, RotateCcw, ShieldCheck, TriangleAlert, Upload } from "lucide-react";
import { acceptedTypes, documents, expiries, maxBytes, purposes, type DocTypeId } from "./data";

const inputBase =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]";
const primaryBtn =
  "btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)] disabled:pointer-events-none disabled:opacity-50";
const ghostBtn =
  "inline-flex h-10 items-center gap-2 rounded-full border border-slate-300 px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink";

type Stage = "form" | "checking" | "settings" | "shared";

const fmtSize = (b: number) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`);
const fmtDate = (d: Date) => d.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/** Sample sender/recipient walkthrough. Files never leave the browser — nothing is uploaded. */
export default function SampleExchange() {
  const [tab, setTab] = useState<"sender" | "recipient">("sender");
  const ids = useId();

  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Sample view" className="flex gap-6 border-b border-slate-200">
        {(["sender", "recipient"] as const).map((t) => {
          const on = tab === t;
          return (
            <button
              key={t}
              id={`${ids}-tab-${t}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${ids}-panel-${t}`}
              onClick={() => setTab(t)}
              className={`-mb-px border-b-2 px-2 pb-3 text-sm font-semibold transition-colors ${on ? "border-brand text-ink" : "border-transparent text-slate-500 hover:text-ink"}`}
            >
              {t === "sender" ? "As the sender" : "As the recipient"}
            </button>
          );
        })}
      </div>
      <div key={tab} id={`${ids}-panel-${tab}`} role="tabpanel" aria-labelledby={`${ids}-tab-${tab}`} className="mt-4 max-w-2xl animate-fade-up">
        {tab === "sender" ? <SenderPanel /> : <RecipientPanel />}
      </div>
    </div>
  );
}

function SenderPanel() {
  const [docType, setDocType] = useState<DocTypeId | "">("");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [inputKey, setInputKey] = useState(0);
  const [stage, setStage] = useState<Stage>("form");
  const [redacted, setRedacted] = useState(false);
  const [purpose, setPurpose] = useState(purposes[0]);
  const [days, setDays] = useState(3);
  const [sharedAt, setSharedAt] = useState<Date | null>(null);
  const [revokedAt, setRevokedAt] = useState<Date | null>(null);

  const doc = documents.find((d) => d.id === docType);
  const canCheck = !!doc?.supported && !!file && !fileError;

  useEffect(() => {
    if (stage !== "checking") return;
    const t = setTimeout(() => setStage("settings"), 1400);
    return () => clearTimeout(t);
  }, [stage]);

  const pickFile = (f: File | null) => {
    setFile(f);
    if (!f) return setFileError("");
    if (!acceptedTypes.includes(f.type)) return setFileError("This file type isn't accepted. Use a PDF, JPG or PNG.");
    if (f.size > maxBytes) return setFileError(`This file is ${fmtSize(f.size)}. The limit is 10 MB.`);
    setFileError("");
  };

  const reset = () => {
    setDocType("");
    pickFile(null);
    setInputKey((k) => k + 1);
    setStage("form");
    setRedacted(false);
    setPurpose(purposes[0]);
    setDays(3);
    setSharedAt(null);
    setRevokedAt(null);
  };

  if (stage === "shared" && doc && file && sharedAt) {
    const expires = new Date(sharedAt.getTime() + days * 86_400_000);
    return (
      <div className={card}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-[15px] font-bold text-ink">{revokedAt ? "Access revoked" : "Shared with buyer J.A."}</h3>
            <p className="mt-1 text-[12px] text-slate-500">Sample only — nothing was uploaded or sent.</p>
          </div>
          <span
            className={`animate-pop rounded-full px-3 py-1 text-[11px] font-bold ${revokedAt ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}
          >
            {revokedAt ? "Revoked" : "Active"}
          </span>
        </div>
        <dl className="mt-4 grid gap-x-6 gap-y-3 text-[13px] sm:grid-cols-2">
          {[
            ["Document", `${doc.name}`],
            ["File", `${file.name} · ${fmtSize(file.size)}`],
            ["Recipient", "Buyer J.A. only"],
            ["Purpose", purpose],
            ["Access ends", revokedAt ? fmtDate(revokedAt) : fmtDate(expires)],
            ["Notification", "Sent without the document attached"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[12px] text-slate-500">{k}</dt>
              <dd className="mt-0.5 font-medium break-words text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <h4 className="mt-5 text-[12px] font-semibold tracking-wide text-slate-500 uppercase">Access record</h4>
        <ul className="mt-2 space-y-1.5 text-[13px] text-ink">
          <li className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> Shared by you · {fmtDate(sharedAt)}
          </li>
          {revokedAt && (
            <li className="flex animate-fade-up gap-2">
              <Ban className="mt-0.5 h-4 w-4 shrink-0 text-red-600" /> Access revoked by you · {fmtDate(revokedAt)}
            </li>
          )}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          {!revokedAt && (
            <button type="button" onClick={() => setRevokedAt(new Date())} className={`${ghostBtn} hover:border-red-600 hover:text-red-700`}>
              <Ban className="h-4 w-4" /> Revoke access
            </button>
          )}
          <button type="button" onClick={reset} className={ghostBtn}>
            <RotateCcw className="h-4 w-4" /> Start again
          </button>
        </div>
        {revokedAt && <p className="mt-3 text-[12px] text-slate-500">Revoking stops new access. It can&apos;t delete copies already downloaded.</p>}
      </div>
    );
  }

  return (
    <div className={card}>
      <h3 className="text-[15px] font-bold text-ink">Share a document</h3>

      <label htmlFor="sde-doc-type" className="mt-4 block text-[12px] font-semibold text-ink">
        Document type
      </label>
      <span className="relative mt-1.5 block">
        <select
          id="sde-doc-type"
          value={docType}
          disabled={stage !== "form"}
          onChange={(e) => {
            setDocType(e.target.value as DocTypeId);
            setRedacted(false);
          }}
          className={`${inputBase} cursor-pointer appearance-none pr-9 disabled:cursor-default disabled:bg-slate-50`}
        >
          <option value="">Choose</option>
          {documents.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
              {d.supported ? "" : " — not supported"}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
      <div aria-live="polite">
        {doc && (
          <p
            key={doc.id}
            className={`mt-2 flex animate-fade-up gap-2 rounded-lg px-3 py-2 text-[12px] leading-relaxed ${doc.supported ? "bg-slate-50 text-slate-700" : "bg-red-50 text-red-700"}`}
          >
            {doc.supported ? <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" /> : <Ban className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
            {doc.supported ? doc.note : "Identity documents can't be shared here. Identity checks happen separately through Identity Verified."}
          </p>
        )}
      </div>

      <label htmlFor="sde-file" className="mt-4 block text-[12px] font-semibold text-ink">
        File
      </label>
      <input
        key={inputKey}
        id="sde-file"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        disabled={stage !== "form" || doc?.supported === false}
        aria-describedby="sde-file-hint"
        aria-invalid={!!fileError}
        onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
        className={`${inputBase} mt-1.5 h-auto cursor-pointer py-2 text-[13px] file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-[13px] file:font-semibold file:text-ink hover:file:bg-brand disabled:cursor-not-allowed disabled:opacity-60 ${fileError ? "border-red-500" : ""}`}
      />
      <p id="sde-file-hint" className="mt-1.5 text-[11px] text-slate-500">
        PDF, JPG or PNG up to 10 MB. In this sample the file stays on your device.
      </p>
      {fileError && (
        <p role="alert" className="mt-2 flex animate-fade-up items-center gap-1.5 text-[12px] font-medium text-red-700">
          <TriangleAlert className="h-3.5 w-3.5" /> {fileError}
        </p>
      )}

      {stage === "form" && (
        <button type="button" disabled={!canCheck} onClick={() => setStage("checking")} className={`${primaryBtn} mt-5`}>
          <Upload className="h-4 w-4" /> Upload and check
        </button>
      )}

      <div aria-live="polite">
        {stage === "checking" && (
          <p className="mt-5 flex animate-fade-up items-center gap-2 rounded-lg bg-slate-50 px-3 py-3 text-[13px] text-ink">
            <Loader2 className="h-4 w-4 animate-spin text-gold" /> Checking file type and scanning for known threats…
          </p>
        )}

        {stage === "settings" && doc && file && (
          <div className="mt-5 animate-fade-up space-y-5">
            <ul className="space-y-1.5 rounded-lg bg-emerald-50 px-3 py-3 text-[13px] text-emerald-800">
              <li className="flex gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> File type accepted: {file.name.split(".").pop()?.toUpperCase()} · {fmtSize(file.size)}
              </li>
              <li className="flex gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> No known threats found (sample check)
              </li>
            </ul>

            <div>
              <p className="text-[12px] font-semibold text-ink">Review</p>
              <label className="group mt-2 flex cursor-pointer items-start gap-3 rounded-lg px-1 py-1.5 text-[13px] transition-colors hover:bg-slate-50">
                <input type="checkbox" checked={redacted} onChange={(e) => setRedacted(e.target.checked)} className="peer sr-only" />
                <span
                  className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50 ${
                    redacted ? "border-ink bg-ink text-brand" : "border-slate-400 bg-white group-hover:border-ink"
                  }`}
                >
                  {redacted && <Check className="h-3 w-3 animate-pop" strokeWidth={3} />}
                </span>
                <span className="text-ink">
                  {doc.redactionRequired ? "I've hidden my address and reference numbers (required)" : "I've reviewed the file and hidden anything personal I don't need to share"}
                </span>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[12px] font-semibold text-ink">Recipient</p>
                <p className="mt-1.5 flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-ink">
                  <Lock className="h-3.5 w-3.5 text-slate-500" /> Buyer J.A. (only participant)
                </p>
              </div>
              <div>
                <label htmlFor="sde-purpose" className="text-[12px] font-semibold text-ink">
                  Purpose
                </label>
                <span className="relative mt-1.5 block">
                  <select id="sde-purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} className={`${inputBase} cursor-pointer appearance-none pr-9`}>
                    {purposes.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                </span>
              </div>
            </div>

            <fieldset>
              <legend className="text-[12px] font-semibold text-ink">Access ends after</legend>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {expiries.map((x) => (
                  <label
                    key={x.value}
                    className={`inline-flex h-9 cursor-pointer items-center rounded-full border px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/50 ${
                      days === x.value ? "border-brand bg-brand text-ink" : "border-slate-300 text-ink hover:border-ink"
                    }`}
                  >
                    <input type="radio" name="sde-expiry" checked={days === x.value} onChange={() => setDays(x.value)} className="sr-only" />
                    {x.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={doc.redactionRequired && !redacted}
                onClick={() => {
                  setSharedAt(new Date());
                  setStage("shared");
                }}
                className={primaryBtn}
              >
                Share with J.A.
              </button>
              <button type="button" onClick={reset} className={ghostBtn}>
                Cancel
              </button>
            </div>
            {doc.redactionRequired && !redacted && <p className="text-[12px] text-slate-500">Confirm the redaction above to share a registration document.</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function RecipientPanel() {
  const [opened, setOpened] = useState<Date | null>(null);

  return (
    <div className={card}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-bold text-ink">Shared with you</h3>
          <p className="mt-1 text-[12px] text-slate-500">From the seller · TX-•••4821</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800">
          <Clock className="h-3 w-3" /> Access ends in 3 days
        </span>
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-3 text-[13px] sm:grid-cols-2">
        {[
          ["Document", "Service history (redacted)"],
          ["Purpose", "Review service history"],
          ["Shared with", "You only"],
          ["Checked", "File type and known threats"],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-[12px] text-slate-500">{k}</dt>
            <dd className="mt-0.5 font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>

      <div aria-live="polite">
        {opened ? (
          <div className="mt-5 animate-fade-up">
            <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <div className="w-3/4 space-y-2.5" aria-hidden>
                {[90, 70, 85, 55, 75, 60].map((w, i) => (
                  <div key={i} className="h-2.5 rounded bg-slate-200" style={{ width: `${w}%` }} />
                ))}
              </div>
              <span className="pointer-events-none absolute -rotate-[18deg] text-[13px] font-bold tracking-wide whitespace-nowrap text-slate-400/80 select-none sm:text-base">
                Viewed by J.A. · TX-•••4821 · {fmtDate(opened)}
              </span>
            </div>
            <p className="mt-3 flex gap-2 text-[13px] text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> Your access was recorded · {fmtDate(opened)}
            </p>
            <button type="button" onClick={() => setOpened(null)} className={`${ghostBtn} mt-4`}>
              Close document
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setOpened(new Date())} className={`${primaryBtn} mt-5`}>
            <Eye className="h-4 w-4" /> Open document
          </button>
        )}
      </div>

      <p className="mt-4 text-[12px] leading-relaxed text-slate-500">
        Your email said a document was waiting — it never includes the file. Viewing a document doesn&apos;t prove it&apos;s genuine.
      </p>
    </div>
  );
}
