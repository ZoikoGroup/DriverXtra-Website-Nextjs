"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CircleAlert, Cog, Gauge, Volume2, Zap, Car, TriangleAlert, type LucideIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { useServiceType } from "./ServiceTypeContext";
import { concerns, img, type ConcernId } from "./data";

const icons: Record<ConcernId, LucideIcon> = {
  "warning-light": Gauge,
  "wont-start": Zap,
  noise: Volume2,
  steering: Car,
  "ev-hybrid": Cog,
  other: CircleAlert,
};

export default function ConcernPicker() {
  const [selected, setSelected] = useState<ConcernId | null>(null);
  const { setServiceType } = useServiceType();
  const concern = concerns.find((c) => c.id === selected);

  const findProviders = () => {
    if (!concern) return;
    setServiceType(concern.suggested);
    document.getElementById("find-providers")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div role="group" aria-label="What are you noticing?" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {concerns.map((c, i) => {
          const Icon = icons[c.id];
          const isOn = selected === c.id;
          return (
            <Reveal key={c.id} delay={i * 60} className="h-full">
              <button
                type="button"
                aria-pressed={isOn}
                onClick={() => setSelected(isOn ? null : c.id)}
                className={`group flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl border px-3 py-4 text-center text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-1 ${
                  isOn ? "border-ink bg-brand-light shadow-[0_12px_24px_-16px_rgba(15,23,42,0.5)]" : "border-slate-200 bg-white hover:border-brand"
                }`}
              >
                <Icon className={`h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110 ${isOn ? "text-ink" : "text-gold"}`} />
                {c.label}
              </button>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={150}>
        <div className="group relative mt-4 overflow-hidden rounded-2xl">
          <div className="relative aspect-[1232/770] max-h-[560px] w-full">
            <Image
              src={img("suv-at-sunset.webp")}
              alt="A dark blue SUV parked on a hilltop at sunset"
              fill
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div aria-live="polite" className="sm:absolute sm:bottom-5 sm:left-5 sm:max-w-md">
            {concern && (
              <div key={concern.id} className="animate-fade-up border border-slate-200 bg-white p-5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] sm:rounded-2xl">
                <p className="text-[12px] font-semibold text-slate-500">A good place to start</p>
                <p className="mt-1 text-lg font-extrabold text-ink">{concern.suggested}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{concern.text}</p>
                {concern.safety && (
                  <p className="mt-3 flex gap-2 rounded-lg bg-amber-50 p-2.5 text-[12px] leading-relaxed text-ink">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    {concern.safety}
                  </p>
                )}
                <button
                  type="button"
                  onClick={findProviders}
                  className="group/btn mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-navy px-4 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-brand hover:text-ink"
                >
                  Find providers for this
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </>
  );
}
