"use client";

import { useState } from "react";
import Image from "next/image";

export default function ListingLookComparison() {
  const [showWhyAd, setShowWhyAd] = useState(false);

  return (
    <div className="grid grid-cols-1 items-stretch gap-[16px] pt-[18px] lg:grid-cols-2">
      <div className="flex flex-col gap-[5px]">
        <p className="text-[13px] font-semibold leading-[20.15px] text-[#172033]">Sponsored</p>
        <article className="flex flex-1 items-center gap-[12px] overflow-hidden rounded-[14px] border border-[#b96b13] bg-white">
          <figure className="relative h-full min-h-[100px] w-[140px] shrink-0 bg-[#0f1a2e]">
            <Image
              src="/images/sponsored-listing-standards/sponsored-saloon.jpg"
              alt="2022 Sample Saloon 2.0"
              fill
              sizes="140px"
              className="object-cover"
            />
          </figure>
          <div className="flex flex-1 flex-col gap-[1.5px] py-[12px] pr-[12px]">
            <div className="flex flex-wrap items-center gap-[8px]">
              <span className="rounded-[6px] border-2 border-[#0b1220] bg-white px-[7px] py-[1px] text-[12px] font-extrabold leading-[18.6px] tracking-[0.48px] text-[#0b1220]">
                Ad
              </span>
              <h3 className="text-[16px] font-bold leading-[24.8px] text-[#172033]">
                2022 Sample Saloon 2.0
              </h3>
            </div>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#172033]">
              £15,990 · 21,000 mi · Bradford
            </p>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              Paid for by <strong className="font-bold">Example Motors Ltd</strong> ·{" "}
              <button
                type="button"
                onClick={() => setShowWhyAd((prev) => !prev)}
                aria-expanded={showWhyAd}
                className="cursor-pointer font-semibold text-[#1d5fd1] underline underline-offset-2"
              >
                Why this ad?
              </button>
            </p>
            {showWhyAd && (
              <p className="mt-1 text-[12px] leading-[18px] text-[#4a5670]">
                Paid placement shown in a marked slot for this search category; organic rankings are unaffected.
              </p>
            )}
          </div>
        </article>
      </div>

      <div className="flex flex-col gap-[5px]">
        <p className="text-[13px] font-semibold leading-[20.15px] text-[#172033]">Organic</p>
        <article className="flex flex-1 items-center gap-[12px] overflow-hidden rounded-[14px] border border-[#d7dee8] bg-white">
          <figure className="relative h-full min-h-[100px] w-[140px] shrink-0 bg-[#0f1a2e]">
            <Image
              src="/images/sponsored-listing-standards/organic-hatchback.jpg"
              alt="2021 Example Hatchback 1.0"
              fill
              sizes="140px"
              className="object-cover"
            />
          </figure>
          <div className="flex flex-1 flex-col gap-[2px] py-[12px] pr-[12px]">
            <h3 className="text-[16px] font-bold leading-[24.8px] text-[#172033]">
              2021 Example Hatchback 1.0
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#172033]">
              £12,450 · 32,000 mi · Leeds
            </p>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              Shown because it matches your search. No payment affects this result.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
