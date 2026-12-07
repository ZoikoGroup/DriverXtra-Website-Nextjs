"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Circle, Info, PauseCircle, ShieldAlert, TriangleAlert } from "lucide-react";
import { hrefFor } from "@/lib/navigation";
import { listingStates, type ListingStateId, type Tone } from "./data";

const toneText: Record<Tone, string> = {
  neutral: "text-slate-700",
  info: "text-blue-700",
  warn: "text-amber-700",
  danger: "text-red-700",
  ok: "text-emerald-700",
};
const toneIcon = { neutral: Circle, info: Info, warn: TriangleAlert, danger: ShieldAlert, ok: Check } as const;

/** Switch between listing statuses to see how the same example listing would read. */
export default function ListingStatusDemo() {
  const [stateId, setStateId] = useState<ListingStateId>("no-proof");
  const [added, setAdded] = useState(false);
  const s = listingStates.find((x) => x.id === stateId)!;
  const Icon = toneIcon[s.tone];

  return (
    <div className="mt-8">
      <fieldset className="rounded-2xl border border-slate-200 bg-white px-4 pt-2 pb-4">
        <legend className="px-1 text-[13px] font-semibold text-ink">Listing status</legend>
        <div className="flex flex-wrap gap-2">
          {listingStates.map((x) => {
            const on = x.id === stateId;
            return (
              <label
                key={x.id}
                className={`inline-flex h-9 cursor-pointer items-center rounded-full border px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/50 ${
                  on ? "border-navy bg-navy text-white" : "border-slate-300 text-ink hover:border-ink"
                }`}
              >
                <input
                  type="radio"
                  name="listing-status"
                  checked={on}
                  onChange={() => {
                    setStateId(x.id);
                    setAdded(false);
                  }}
                  className="sr-only"
                />
                {x.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <article className="group mt-3 flex max-w-xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-shadow duration-500 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] sm:flex-row">
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg sm:w-28">
          <Image
            src="/images/counterfeit-prevention/example-listing-car.webp"
            alt="A black saloon car on a road"
            fill
            sizes="(min-width: 640px) 112px, 100vw"
            className={`object-cover transition-all duration-700 group-hover:scale-110 ${s.buyable ? "" : "grayscale"}`}
          />
          {!s.buyable && (
            <span className="absolute inset-0 grid animate-fade-up place-items-center bg-navy/50">
              <PauseCircle className="h-7 w-7 text-white" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example listing</span>
            <span className="text-[14px] font-bold text-ink">Front brake pad set</span>
          </p>
          <dl className="mt-2 grid grid-cols-[88px_1fr] gap-x-3 gap-y-1.5 text-[12px]">
            <dt className="text-slate-500">Brand stated</dt>
            <dd className="font-semibold text-ink">Example Brakes</dd>
            <dt className="text-slate-500">Part role</dt>
            <dd key={s.role} className="animate-fade-up font-semibold text-ink">
              {s.role}
            </dd>
            <dt className="text-slate-500">Condition</dt>
            <dd className="font-semibold text-ink">New</dd>
            <dt className="text-slate-500">Seller</dt>
            <dd className="text-ink">
              <span className="font-semibold">Example Parts Co.</span> <span className="text-[11px] text-slate-500">· Verified Seller (seller-level only)</span>
            </dd>
          </dl>
          <p key={s.id} aria-live="polite" className={`mt-3 flex animate-fade-up gap-1.5 text-[13px] ${toneText[s.tone]}`}>
            <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {s.message}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Fitment is checked separately.{" "}
            <Link href={hrefFor("Fitment Confidence")} className="underline underline-offset-2 transition-colors hover:text-gold">
              Fitment Confidence
            </Link>
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!s.buyable}
              onClick={() => setAdded(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-navy px-4 text-[12px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink disabled:pointer-events-none disabled:bg-slate-300 disabled:text-slate-600"
            >
              {added ? (
                <>
                  <Check className="h-3.5 w-3.5 animate-pop text-brand" /> Added (demo)
                </>
              ) : s.buyable ? (
                "Add to basket (demo)"
              ) : (
                "Unavailable"
              )}
            </button>
            <a href="#report" className="text-[12px] font-semibold text-blue-700 underline underline-offset-2 transition-colors hover:text-gold">
              Report this listing
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
