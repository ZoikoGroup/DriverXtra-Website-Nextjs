"use client";

import { useState } from "react";
import { Car, CreditCard, Globe, Truck, UserRound } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { factors } from "./data";

const icons = { globe: Globe, user: UserRound, car: Car, card: CreditCard, truck: Truck };

/** The five deciding factors. Selecting one explains how it changes the answer. */
export default function FactorCards() {
  const [open, setOpen] = useState<number | null>(null);
  const active = open === null ? null : factors[open];

  return (
    <div className="mt-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {factors.map((f, i) => {
          const Icon = icons[f.icon];
          const on = open === i;
          return (
            <Reveal key={f.title} delay={i * 70} className="h-full">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setOpen(on ? null : i)}
                className={`group h-full w-full rounded-2xl border bg-white p-4 text-left transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none ${
                  on ? "border-brand ring-2 ring-brand/30" : "border-slate-200 hover:border-brand/60"
                }`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-brand transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-4 block text-[14px] font-bold text-ink">{f.title}</span>
              </button>
            </Reveal>
          );
        })}
      </div>
      <div aria-live="polite">
        {active && (
          <p key={active.title} className="mt-3 animate-fade-up rounded-xl border border-slate-200 bg-white px-4 py-3 text-[13px] text-ink">
            <strong className="font-semibold">{active.title}:</strong> {active.text}
          </p>
        )}
      </div>
    </div>
  );
}
