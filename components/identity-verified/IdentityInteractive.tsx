"use client";

import { useState } from "react";
import Link from "next/link";
import { COUNTRY_OPTIONS } from "./data";

export default function AvailabilitySelector() {
  const [selected, setSelected] = useState("");

  const current =
    COUNTRY_OPTIONS.find((item) => item.value === selected) ?? COUNTRY_OPTIONS[0];

  return (
    <article className="flex flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]">
      <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.0215em] text-[#172033]">
        Where it would be available
      </h3>

      <div className="flex flex-col gap-[5px] py-[6px]">
        <label
          htmlFor="ivMk"
          style={{ fontWeight: 650 }}
          className="text-[13px] leading-[20.15px] text-[#172033]"
        >
          Country
        </label>

        <div className="relative">
          <select
            id="ivMk"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.38px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
          >
            {COUNTRY_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[12px] -translate-y-1/2"
          >
            <path
              d="M3.5 5.25L7 8.75L10.5 5.25"
              stroke="#667085"
              strokeWidth="1.28333"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <p id="ivMkN" className="text-[13px] font-normal leading-[20.15px] text-[#4A5670]">
        {current.note}
      </p>
    </article>
  );
}

export function IdentityDemoStatus() {
  const [signedIn, setSignedIn] = useState(false);

  if (signedIn) {
    return (
      <div className="flex flex-col items-start gap-[12px]">
        <div className="w-full rounded-[12px] border border-[#D7DEE8] bg-white p-[16px]">
          <p className="text-[14px] font-bold leading-[21.7px] text-[#172033]">
            Demo status: No check started
          </p>
          <p className="mt-[4px] text-[13px] font-normal leading-[20.15px] text-[#4A5670]">
            Identity checks are not live in any country yet. When operational, only you can view your check status and validity dates here.
          </p>
        </div>
        <button
          id="ivSign"
          type="button"
          onClick={() => setSignedIn(false)}
          style={{ fontWeight: 650 }}
          className="cursor-pointer rounded-full border border-[#D7DEE8] bg-white px-[20px] py-[10px] text-[15px] leading-[23.25px] text-[#0B1220] transition-colors hover:border-[#0B1220]"
        >
          Sign out (demo)
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-[14px]">
      <p className="text-[16px] font-normal leading-[24.8px] text-[#172033]">
        Sign in to see your own status. Nobody else can see your case.
      </p>
      <button
        id="ivSign"
        type="button"
        onClick={() => setSignedIn(true)}
        style={{ fontWeight: 650 }}
        className="cursor-pointer rounded-full bg-[#F5B400] px-[20px] py-[10px] text-[15px] leading-[23.25px] text-[#0B1220] transition-colors hover:bg-[#e5a800]"
      >
        Sign in (demo)
      </button>
    </div>
  );
}

export function AccessibilityHelpLink() {
  return (
    <p className="pt-[0.7px] text-[13px] font-normal leading-[20.15px] text-[#4A5670]">
      <Link
        href="/accessibility-statement"
        className="underline underline-offset-2 hover:text-[#172033]"
      >
        Accessibility
      </Link>
    </p>
  );
}
