"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, HelpCircle, Lock } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import { criteria, roles, steps, unsureQuestions, type RoleId } from "./data";

/** Role choice → indicative criteria and an evidence checklist → progress through the partnership steps. */
export default function PartnerFlow() {
  const [role, setRole] = useState<RoleId | null>(null);
  const [ticked, setTicked] = useState<Record<string, string[]>>({});

  const info = role && role !== "unsure" ? criteria[role] : null;
  const done = role ? (ticked[role] ?? []) : [];
  const ready = !!info && done.length === info.evidence.length;
  // Steps 1–3 can be reached on this page; the rest happen privately later.
  const reached = 1 + (role && role !== "unsure" ? 1 : 0) + (ready ? 1 : 0);

  const toggle = (item: string) => {
    if (!role) return;
    setTicked((t) => {
      const list = t[role] ?? [];
      return { ...t, [role]: list.includes(item) ? list.filter((x) => x !== item) : [...list, item] };
    });
  };

  return (
    <>
      <section id="roles" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Roles" title="Which role describes your organization?" description="The category depends on whose money is lent and what you do with customers." />
          <fieldset className="mt-8">
            <legend className="sr-only">Organization role</legend>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {roles.map((r, i) => {
                const on = role === r.id;
                return (
                  <Reveal key={r.id} delay={i * 90} className="h-full">
                    <label
                      className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/50 ${
                        on ? "border-brand ring-2 ring-brand/30" : "border-slate-200 hover:border-brand/60"
                      }`}
                    >
                      <input type="radio" name="partner-role" checked={on} onChange={() => setRole(r.id)} className="sr-only" />
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <Image src={r.image} alt={r.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                        <span className={`absolute top-3 left-3 grid h-5 w-5 place-items-center rounded-full border-2 transition-colors ${on ? "border-brand bg-brand" : "border-white bg-white/90"}`}>
                          {on && <Check className="h-3 w-3 animate-pop text-ink" strokeWidth={3} />}
                        </span>
                      </div>
                      <div className="p-4">
                        <span className="block text-[14px] font-bold text-ink">{r.title}</span>
                        <span className="mt-1.5 block text-[12px] leading-relaxed text-slate-600">{r.text}</span>
                      </div>
                    </label>
                  </Reveal>
                );
              })}
            </div>
          </fieldset>
        </div>
      </section>

      <section id="criteria" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Criteria & evidence" title="What review may look at" />
          <div aria-live="polite">
            {!role && (
              <Reveal delay={150}>
                <p className="mt-8 text-[13px] text-slate-500">Choose a role above to see indicative criteria and an evidence-readiness checklist.</p>
              </Reveal>
            )}
            {role === "unsure" && (
              <div className="mt-8 animate-fade-up rounded-2xl border border-slate-200 bg-white p-5">
                <p className="flex items-center gap-2 text-[15px] font-bold text-ink">
                  <HelpCircle className="h-4 w-4 text-gold" /> Three questions to find your role
                </p>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[13px] text-slate-700">
                  {unsureQuestions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ol>
                <div className="mt-4 flex flex-wrap gap-2">
                  {roles
                    .filter((r) => r.id !== "unsure")
                    .map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRole(r.id)}
                        className="inline-flex h-9 items-center rounded-full border border-slate-300 px-4 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand"
                      >
                        I&apos;m a {r.title.toLowerCase()}
                      </button>
                    ))}
                </div>
              </div>
            )}
            {info && (
              <div key={role} className="mt-8 grid animate-fade-up gap-5 md:grid-cols-2">
                <article className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                  <h3 className="text-[15px] font-bold text-ink">Indicative criteria · {roles.find((r) => r.id === role)?.title}</h3>
                  <ul className="mt-3 space-y-2 text-[13px] text-ink">
                    {info.criteria.map((c) => (
                      <li key={c} className="flex gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {c}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[12px] text-slate-500">Indicative only. Final requirements would be confirmed during a private review.</p>
                </article>
                <article className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                  <h3 className="text-[15px] font-bold text-ink">Evidence-readiness checklist</h3>
                  <ul className="mt-3 space-y-1">
                    {info.evidence.map((item) => {
                      const on = done.includes(item);
                      return (
                        <li key={item}>
                          <label className="group flex cursor-pointer items-start gap-3 rounded-lg px-1 py-1.5 text-[13px] transition-colors hover:bg-slate-50">
                            <input type="checkbox" checked={on} onChange={() => toggle(item)} className="peer sr-only" />
                            <span
                              className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50 ${
                                on ? "border-ink bg-ink text-brand" : "border-slate-400 bg-white group-hover:border-ink"
                              }`}
                            >
                              {on && <Check className="h-3 w-3 animate-pop" strokeWidth={3} />}
                            </span>
                            <span className={on ? "text-slate-500" : "text-ink"}>I have: {item}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden>
                    <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${(done.length / info.evidence.length) * 100}%` }} />
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-[12px] text-slate-500">
                    <Lock className="h-3 w-3" />
                    {done.length} of {info.evidence.length} ready · a self-check only — nothing is sent, and don&apos;t send documents yet.
                  </p>
                </article>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Process" title="How a partnership would progress" description="Each step is separate. Reaching one doesn't guarantee the next." />
          <ol className="mt-8 grid gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {steps.map((s, i) => {
              const isDone = i < reached;
              const isHere = i === reached - 1;
              return (
                <Reveal as="li" key={s} delay={i * 60} className="h-full">
                  <div
                    aria-current={isHere ? "step" : undefined}
                    className={`group h-full rounded-xl border bg-white p-3 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] ${isHere ? "border-brand ring-2 ring-brand/30" : "border-slate-200"}`}
                  >
                    <span className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold transition-colors duration-500 ${isDone ? "bg-brand text-ink" : "bg-navy text-brand"}`}>
                      {isDone && !isHere ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
                    </span>
                    <p className="mt-3 text-[13px] font-semibold text-ink">{s}</p>
                    {isHere && <p className="mt-1 animate-fade-up text-[11px] font-semibold text-gold">You&apos;re here</p>}
                  </div>
                </Reveal>
              );
            })}
          </ol>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                <h3 className="text-[15px] font-bold text-ink">Fair review</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  If more information is needed, you&apos;d be told what and why, and given a way to correct or add to it. A request for clarification isn&apos;t an accusation or a rejection.
                </p>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                  <Lock className="h-4 w-4" /> Confidential documents
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Documents would only ever be requested through a protected, private workflow — never by email or on a public page. That workflow doesn&apos;t exist yet, so don&apos;t send any documents.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
