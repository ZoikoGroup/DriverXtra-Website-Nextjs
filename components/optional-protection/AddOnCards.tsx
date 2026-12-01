"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { addOns, type AddOnId } from "./data";

const hoverCard = "transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

export default function AddOnCards() {
  const [open, setOpen] = useState<AddOnId | null>(null);

  return (
    <div className="mt-8 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {addOns.map((a, i) => {
        const isOpen = open === a.id;
        const panelId = `questions-${a.id}`;
        return (
          <Reveal key={a.id} delay={i * 90}>
            <article className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
              <div className="relative aspect-[297/112] overflow-hidden">
                <Image
                  src={a.image}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] text-slate-500">{a.kind}</p>
                <h3 className="mt-2 text-[15px] font-bold text-ink">{a.name}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{a.text}</p>
                <div className="mt-4 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : a.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-[13px] font-semibold text-ink transition-colors hover:text-gold"
                  >
                    Questions to ask
                    <Plus className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                  </button>
                  <div id={panelId} className={`grid transition-[grid-template-rows] duration-400 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <ul className="overflow-hidden">
                      {a.questions.map((q) => (
                        <li key={q} className="flex gap-2 px-3.5 pb-2.5 text-[12px] leading-relaxed text-slate-600 first:pt-0.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
