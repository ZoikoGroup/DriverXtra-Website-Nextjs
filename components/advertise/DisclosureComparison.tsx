"use client";

import { useState } from "react";
import Image from "next/image";

export default function DisclosureComparison() {
  const [showAdInfo, setShowAdInfo] = useState(false);

  return (
    <div className="grid grid-cols-1 items-stretch gap-[16px] pt-[22px] lg:grid-cols-2">
      <div className="flex flex-col gap-[5px]">
        <p className="text-[13px] font-semibold leading-[20.15px] text-[#172033]">Organic result</p>
        <article className="flex flex-1 items-center gap-[12px] overflow-hidden rounded-[14px] border border-[#d7dee8] bg-white">
          <figure className="relative h-full min-h-[100px] w-[140px] shrink-0 bg-[#0f1a2e]">
            <Image
              src="/images/advertise/organic-hatchback.jpg"
              alt="2021 Example Hatchback"
              fill
              sizes="140px"
              className="object-cover"
            />
          </figure>
          <div className="flex flex-1 flex-col gap-[2px] pt-[9.5px] pr-[12px] pb-[12px]">
            <h3 className="text-[16px] font-bold leading-[24.8px] text-[#172033]">
              2021 Example Hatchback
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#172033]">
              £12,450 · 32,000 mi · Leeds
            </p>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              Shown because it matches the search.
            </p>
          </div>
        </article>
      </div>

      <div className="flex flex-col gap-[5px]">
        <p className="text-[13px] font-semibold leading-[20.15px] text-[#172033]">
          Sponsored result
        </p>
        <article className="relative flex flex-1 items-center gap-[12px] overflow-hidden rounded-[14px] border border-[#b96b13] bg-white">
          <span className="absolute top-[8px] left-[8px] z-10 rounded-[6px] border-2 border-[#0b1220] bg-white px-[7px] py-[1px] text-[12px] font-extrabold leading-[18.6px] tracking-[0.48px] text-[#0b1220]">
            Ad
          </span>
          <figure className="relative h-full min-h-[100px] w-[140px] shrink-0 bg-[#0f1a2e]">
            <Image
              src="/images/advertise/sponsored-saloon.jpg"
              alt="2022 Sample Saloon"
              fill
              sizes="140px"
              className="object-cover"
            />
          </figure>
          <div className="flex flex-1 flex-col gap-[2px] pt-[9.5px] pr-[12px] pb-[12px]">
            <h3 className="text-[16px] font-bold leading-[24.8px] text-[#172033]">
              2022 Sample Saloon
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#172033]">
              £15,990 · 21,000 mi · Bradford
            </p>
            <button
              type="button"
              onClick={() => setShowAdInfo((prev) => !prev)}
              aria-expanded={showAdInfo}
              className="w-fit cursor-pointer text-left text-[13px] font-semibold leading-[20.15px] text-[#1d5fd1] underline underline-offset-2"
            >
              Why am I seeing this ad?
            </button>
            {showAdInfo && (
              <p className="mt-1 text-[12px] leading-[18px] text-[#4a5670]">
                This is a paid placement matched contextually to the category being browsed.
              </p>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
