"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, ChevronDown, CreditCard, FileText, LogIn, LogOut, Plus, Siren, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import { appealSteps, disputeSteps, outcomes, sampleCase, situations, type CaseItem, type SituationId } from "./data";

const primaryBtn =
  "btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";
const ghostBtn =
  "inline-flex h-10 items-center gap-2 rounded-full border border-slate-300 px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink";
const inputBase =
  "w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const errorText = "mt-1.5 animate-fade-up text-[12px] font-medium text-red-700";

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/** "What happened?" → the matching process → a sample private case area. Shared state links the three sections. */
export default function CaseFlow() {
  const [picked, setPicked] = useState<SituationId | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [cases, setCases] = useState<CaseItem[]>([sampleCase]);
  const [starting, setStarting] = useState(false);

  const situation = situations.find((s) => s.id === picked);
  const highlight = situation?.process === "dispute" || situation?.process === "appeal" ? situation.process : null;

  const startCase = () => {
    setSignedIn(true);
    setStarting(true);
    scrollTo("your-case");
  };

  return (
    <>
      <section id="get-started" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Get started" title="What happened?" />
          <div role="radiogroup" aria-label="What happened" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {situations.map((s, i) => {
              const on = picked === s.id;
              const danger = s.process === "urgent";
              return (
                <Reveal key={s.id} delay={i * 70} className="h-full">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setPicked(s.id)}
                    className={`group h-full w-full rounded-xl border bg-white p-4 text-left transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none ${
                      on ? (danger ? "border-red-500 ring-2 ring-red-200" : "border-brand ring-2 ring-brand/30") : danger ? "border-red-200 hover:border-red-400" : "border-slate-200 hover:border-brand/60"
                    }`}
                  >
                    <span className={`flex items-start justify-between gap-2 text-[14px] font-bold ${danger ? "text-red-800" : "text-ink"}`}>
                      {s.title}
                      {on && <Check className={`h-4 w-4 shrink-0 animate-pop ${danger ? "text-red-600" : "text-gold"}`} strokeWidth={3} />}
                    </span>
                    <span className="mt-1.5 block text-[12px] leading-relaxed text-slate-600">{s.text}</span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <div aria-live="polite">
            {situation && (
              <div
                key={situation.id}
                className={`mt-5 animate-fade-up rounded-2xl border p-5 ${situation.process === "urgent" ? "border-red-200 bg-red-50" : "border-slate-200 bg-slate-50"}`}
              >
                {situation.process === "urgent" ? (
                  <>
                    <p className="flex items-center gap-2 text-[15px] font-bold text-red-800">
                      <Siren className="h-5 w-5" /> Act now
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-red-900">
                      If anyone is in immediate danger, contact your local emergency services first. Stop using a part you think is unsafe, then report it so it can be reviewed
                      straight away.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link href="/counterfeit-prevention#report" className={primaryBtn}>
                        Report an unsafe part <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link href={hrefFor("Report Fraud")} className={`${ghostBtn} bg-white`}>
                        Report fraud
                      </Link>
                    </div>
                  </>
                ) : situation.process === "payment" ? (
                  <>
                    <p className="flex items-center gap-2 text-[15px] font-bold text-ink">
                      <CreditCard className="h-5 w-5 text-gold" /> Start with your bank or payment provider
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                      They decide chargebacks and payment disputes under their own rules. We can give you order details to support your claim. If the problem is with the item
                      itself, you can also open a dispute.
                    </p>
                    <PrepareList items={situation.prepare} />
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link href={hrefFor("Payment / Order Support")} className={ghostBtn}>
                        Payment &amp; Order Support
                      </Link>
                      <a href="#other-options" className={ghostBtn}>
                        See your other options
                      </a>
                      <button type="button" onClick={startCase} className={primaryBtn}>
                        Open a dispute instead
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="flex items-center gap-2 text-[15px] font-bold text-ink">
                      <FileText className="h-5 w-5 text-gold" /> This is {situation.process === "dispute" ? "a dispute — between you and the other user" : "an appeal — of a DriverXtra decision"}
                    </p>
                    <PrepareList items={situation.prepare} />
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button type="button" onClick={startCase} className={primaryBtn}>
                        Start {situation.process === "dispute" ? "a dispute" : "an appeal"} <ArrowRight className="h-4 w-4" />
                      </button>
                      <a href="#how-it-works" className={ghostBtn}>
                        See how it works
                      </a>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="How it works" title="Disputes and appeals are different processes" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <StepsCard title="Dispute — between users" steps={disputeSteps} active={highlight === "dispute"} dim={highlight === "appeal"} />
            <StepsCard title="Appeal — of a DriverXtra decision" steps={appealSteps} active={highlight === "appeal"} dim={highlight === "dispute"} delay={120} />
          </div>
        </div>
      </section>

      <section id="your-case" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Your case" title="Your disputes and appeals" description="Private to the people involved." />
          {!signedIn ? (
            <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
              <Reveal delay={150}>
                <p className="text-[15px] text-ink">Sign in to start or follow a case. Case details are never shown publicly.</p>
                <button type="button" onClick={() => setSignedIn(true)} className={`${primaryBtn} mt-4`}>
                  <LogIn className="h-4 w-4" /> Sign in (demo)
                </button>
                <p className="mt-3 text-[12px] text-slate-500">The demo uses a sample account — you won&apos;t be asked for any details.</p>
              </Reveal>
              <Reveal direction="left" delay={200}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/disputes-appeals/your-case-laptop.webp"
                    alt="An open laptop on a white desk next to a plant and a yellow mug"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </Reveal>
            </div>
          ) : (
            <div className="mt-6 animate-fade-up">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px] text-slate-600">
                  Signed in as a <strong className="font-semibold text-ink">sample account</strong> · demo data only
                </p>
                <div className="flex flex-wrap gap-2">
                  {!starting && (
                    <button type="button" onClick={() => setStarting(true)} className={primaryBtn}>
                      <Plus className="h-4 w-4" /> Start a case
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSignedIn(false);
                      setStarting(false);
                      setCases([sampleCase]);
                    }}
                    className={ghostBtn}
                  >
                    <LogOut className="h-4 w-4" /> Sign out
                  </button>
                </div>
              </div>

              {starting && (
                <NewCaseForm
                  initial={picked && situation?.process !== "urgent" ? picked : ""}
                  onCancel={() => setStarting(false)}
                  onSubmit={(c) => {
                    setCases((list) => [c, ...list]);
                    setStarting(false);
                  }}
                />
              )}

              <ul className="mt-5 grid gap-4 lg:grid-cols-2">
                {cases.map((c, i) => (
                  <CaseCard key={c.ref} item={c} fresh={i === 0 && cases.length > 1} />
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function PrepareList({ items }: { items: string[] }) {
  return (
    <>
      <p className="mt-3 text-[12px] font-semibold tracking-wide text-slate-500 uppercase">Have ready</p>
      <ul className="mt-2 grid gap-1.5 text-[13px] text-ink sm:grid-cols-3">
        {items.map((p) => (
          <li key={p} className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {p}
          </li>
        ))}
      </ul>
    </>
  );
}

function StepsCard({ title, steps, active, dim, delay = 0 }: { title: string; steps: string[]; active: boolean; dim: boolean; delay?: number }) {
  return (
    <Reveal direction={delay ? "left" : "right"} delay={delay} className="h-full">
      <article
        className={`h-full rounded-2xl border bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] ${
          active ? "border-brand ring-2 ring-brand/30" : "border-slate-200"
        } ${dim ? "opacity-60" : ""}`}
      >
        <h3 className="text-[15px] font-bold text-ink">{title}</h3>
        <ol className="mt-3 space-y-2">
          {steps.map((s, i) => (
            <li
              key={s}
              className="group flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-[13px] font-semibold text-ink transition-all duration-300 hover:translate-x-1 hover:border-brand/60"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-[11px] font-bold text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </article>
    </Reveal>
  );
}

function CaseCard({ item, fresh }: { item: CaseItem; fresh: boolean }) {
  const steps = item.kind === "dispute" ? disputeSteps : appealSteps;
  return (
    <li className={`rounded-2xl border bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] ${fresh ? "animate-fade-up border-brand" : "border-slate-200"}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
            {item.kind} · <span className="font-mono">{item.ref}</span>
          </p>
          <h3 className="mt-1 text-[15px] font-bold text-ink">{item.title}</h3>
        </div>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800">Updated {item.updated}</span>
      </div>
      <p className="mt-2 text-[13px] text-slate-600">{item.status}</p>
      <ol className="mt-4 space-y-1.5">
        {steps.map((s, i) => {
          const done = i < item.stage;
          const here = i === item.stage;
          return (
            <li key={s} aria-current={here ? "step" : undefined} className={`flex items-center gap-2.5 text-[12px] ${here ? "font-semibold text-ink" : done ? "text-slate-600" : "text-slate-400"}`}>
              <span
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${done ? "bg-emerald-600 text-white" : here ? "bg-brand text-ink" : "bg-slate-100 text-slate-400"}`}
              >
                {done ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
              </span>
              {s}
              {here && <span className="text-[11px] font-semibold text-gold">· Now</span>}
            </li>
          );
        })}
      </ol>
    </li>
  );
}

function NewCaseForm({ initial, onCancel, onSubmit }: { initial: SituationId | ""; onCancel: () => void; onSubmit: (c: CaseItem) => void }) {
  const choices = situations.filter((s) => s.process === "dispute" || s.process === "appeal");
  const [type, setType] = useState<SituationId | "">(choices.some((c) => c.id === initial) ? initial : "");
  const [reference, setReference] = useState("");
  const [details, setDetails] = useState("");
  const [outcome, setOutcome] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Partial<Record<"type" | "reference" | "details" | "outcome" | "files", string>>>({});

  const situation = situations.find((s) => s.id === type);
  const isAppeal = situation?.process === "appeal";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: typeof errors = {};
    if (!situation) er.type = "Choose what the case is about.";
    if (!reference.trim()) er.reference = isAppeal ? "Enter the decision notice reference." : "Enter the order reference.";
    if (details.trim().length < 20) er.details = "Tell us what happened (at least 20 characters).";
    if (!outcome) er.outcome = "Choose the outcome you're asking for.";
    if (files.length > 5) er.files = "Add up to 5 files.";
    else if (files.some((f) => f.size > 10 * 1024 * 1024)) er.files = "Each file must be 10 MB or smaller.";
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(`case-${Object.keys(er)[0]}`)?.focus();
      return;
    }
    const kind = situation!.process === "appeal" ? "appeal" : "dispute";
    onSubmit({
      ref: `${kind === "appeal" ? "APL" : "DSP"}-${Math.floor(100 + Math.random() * 900)}`,
      kind,
      title: situation!.title,
      stage: 1,
      status: kind === "appeal" ? "Submitted — waiting for a reviewer who wasn't involved" : "Submitted — the other party has been told and can respond",
      updated: "just now",
    });
  };

  const field = (bad: boolean) => `${inputBase} ${bad ? "border-red-500" : "border-slate-300"}`;

  return (
    <form noValidate onSubmit={submit} className="mt-5 max-w-3xl animate-fade-up rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[15px] font-bold text-ink">Start a case</h3>
        <button type="button" onClick={onCancel} aria-label="Close form" className="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition-colors hover:bg-white hover:text-ink">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="case-type" className="block text-[12px] font-semibold text-ink">
            What&apos;s it about?
          </label>
          <span className="relative mt-1.5 block">
            <select id="case-type" value={type} onChange={(e) => setType(e.target.value as SituationId)} className={`${field(!!errors.type)} h-11 cursor-pointer appearance-none pr-9`}>
              <option value="">Choose</option>
              {choices.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
          </span>
          {errors.type && <p className={errorText}>{errors.type}</p>}
          {situation && <p className="mt-1.5 text-[11px] text-slate-500">This starts {isAppeal ? "an appeal of a DriverXtra decision" : "a dispute with the other user"}.</p>}
        </div>
        <div>
          <label htmlFor="case-reference" className="block text-[12px] font-semibold text-ink">
            {isAppeal ? "Decision notice reference" : "Order reference"}
          </label>
          <input
            id="case-reference"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder={isAppeal ? "e.g. DEC-2048" : "e.g. ORD-4821"}
            className={`${field(!!errors.reference)} mt-1.5 h-11`}
          />
          {errors.reference && <p className={errorText}>{errors.reference}</p>}
        </div>
      </div>

      <label htmlFor="case-details" className="mt-4 block text-[12px] font-semibold text-ink">
        {isAppeal ? "Why do you think the decision is wrong?" : "What happened?"}
      </label>
      <textarea id="case-details" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} className={`${field(!!errors.details)} mt-1.5 resize-y py-2.5`} />
      {errors.details && <p className={errorText}>{errors.details}</p>}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="case-outcome" className="block text-[12px] font-semibold text-ink">
            Outcome you&apos;re asking for
          </label>
          <span className="relative mt-1.5 block">
            <select id="case-outcome" value={outcome} onChange={(e) => setOutcome(e.target.value)} className={`${field(!!errors.outcome)} h-11 cursor-pointer appearance-none pr-9`}>
              <option value="">Choose</option>
              {outcomes.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
          </span>
          {errors.outcome && <p className={errorText}>{errors.outcome}</p>}
        </div>
        <div>
          <label htmlFor="case-files" className="block text-[12px] font-semibold text-ink">
            Evidence (optional)
          </label>
          <input
            id="case-files"
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
            className={`${field(!!errors.files)} mt-1.5 cursor-pointer py-2 text-[13px] file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-[13px] file:font-semibold file:text-ink hover:file:bg-brand`}
          />
          <p className={errors.files ? errorText : "mt-1.5 text-[11px] text-slate-500"}>{errors.files ?? "Up to 5 files · PDF, JPG or PNG · 10 MB each."}</p>
        </div>
      </div>

      <p className="mt-4 flex gap-2 text-[12px] text-slate-500">
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Submitting starts a review — it doesn&apos;t decide the outcome. This demo doesn&apos;t send anything.
      </p>
      <button type="submit" className={`${primaryBtn} mt-4 w-full sm:w-auto`}>
        Submit case
      </button>
    </form>
  );
}
