"use client";

import { useInsurerMarket } from "./MarketContext";
import { REGISTER_INFO } from "./data";

export default function AuthorizationLookup() {
  const { country } = useInsurerMarket();
  const info = country ? REGISTER_INFO[country] : null;

  return (
    <div id="inLook" className="h-full w-full">
      <article className="h-full rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
        <h3 className="pt-[4px] text-[17.5px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
          Where to look it up
        </h3>
        {info ? (
          <div className="mt-[10px] space-y-[6px]">
            <p className="text-[14px] font-semibold leading-[21px] text-[#172033]">{info.title}</p>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#4a5670]">{info.body}</p>
          </div>
        ) : (
          <p className="mt-[10px] text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
            Choose the UK or US above to see official registers.
          </p>
        )}
      </article>
    </div>
  );
}
