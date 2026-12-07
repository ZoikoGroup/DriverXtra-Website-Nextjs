"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, LifeBuoy, ShieldAlert } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { hrefFor } from "@/lib/navigation";
import { topics, type TopicId } from "./data";
import { OPEN_TOPIC_EVENT } from "./OrderHelp";

const primaryBtn =
  "btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";
const ghostBtn =
  "inline-flex h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink";

/** "What do you need help with?" cards. Each shows guidance and can open that topic on the sample order below. */
export default function TopicChooser() {
  const [picked, setPicked] = useState<TopicId | null>(null);
  const topic = topics.find((t) => t.id === picked);

  const openOnOrder = (id: TopicId) => {
    window.dispatchEvent(new CustomEvent<TopicId>(OPEN_TOPIC_EVENT, { detail: id }));
    document.getElementById("your-orders")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div role="radiogroup" aria-label="What do you need help with" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((t, i) => {
          const on = picked === t.id;
          return (
            <Reveal key={t.id} delay={i * 60} className="h-full">
              <button
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPicked(t.id)}
                className={`h-full w-full rounded-xl border bg-white px-4 py-3.5 text-left transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none ${
                  on ? (t.urgent ? "border-red-500 ring-2 ring-red-200" : "border-brand ring-2 ring-brand/30") : t.urgent ? "border-red-200 hover:border-red-400" : "border-slate-200 hover:border-brand/60"
                }`}
              >
                <span className={`flex items-start justify-between gap-2 text-[14px] font-bold ${t.urgent ? "text-red-800" : "text-ink"}`}>
                  {t.title}
                  {on && <Check className={`h-4 w-4 shrink-0 animate-pop ${t.urgent ? "text-red-600" : "text-gold"}`} strokeWidth={3} />}
                </span>
                <span className="mt-1 block text-[12px] text-slate-600">{t.text}</span>
              </button>
            </Reveal>
          );
        })}
      </div>

      <div aria-live="polite">
        {topic && (
          <div key={topic.id} className={`mt-5 animate-fade-up rounded-2xl border p-5 ${topic.urgent ? "border-red-200 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
            <p className={`flex items-center gap-2 text-[15px] font-bold ${topic.urgent ? "text-red-800" : "text-ink"}`}>
              {topic.urgent ? <ShieldAlert className="h-5 w-5" /> : <LifeBuoy className="h-5 w-5 text-gold" />} {topic.heading}
            </p>
            <p className={`mt-2 max-w-3xl text-[13px] leading-relaxed ${topic.urgent ? "text-red-900" : "text-slate-600"}`}>{topic.body}</p>
            <ul className="mt-3 space-y-1.5 text-[13px] text-ink">
              {topic.tips.map((t, i) => (
                <li key={t} className="flex animate-fade-up gap-2" style={{ animationDelay: `${i * 70}ms` }}>
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${topic.urgent ? "text-red-600" : "text-emerald-600"}`} /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              {topic.urgent ? (
                <>
                  <Link href={hrefFor("Report Fraud")} className={primaryBtn}>
                    Report Fraud <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button type="button" onClick={() => openOnOrder(topic.id)} className={ghostBtn}>
                    Flag it on an order
                  </button>
                </>
              ) : (
                <>
                  <button type="button" onClick={() => openOnOrder(topic.id)} className={primaryBtn}>
                    {topic.id === "payout" ? "Check payout status" : topic.id === "receipt" ? "Get order documents" : "Open my order"} <ArrowRight className="h-4 w-4" />
                  </button>
                  <a href="#who-does-what" className={ghostBtn}>
                    Who&apos;s responsible?
                  </a>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
