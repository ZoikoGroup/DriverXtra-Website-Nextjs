"use client";

import { useState } from "react";
import { READINESS_CHECKS } from "./data";

export default function ReadinessChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => READINESS_CHECKS.map(() => false));

  const toggle = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const count = checked.filter(Boolean).length;

  return (
    <div className="rounded-[18px] border border-[#d7dee8] bg-white p-[20px]">
      <h3 className="text-[17.5px] font-bold leading-[20.97px] tracking-[-0.374px] text-[#172033]">
        Readiness self-check
      </h3>
      <p className="mt-[14px] pt-[10px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
        Advisory only — it can&apos;t approve anything, and nothing is saved.
      </p>

      <ul id="inCk" className="mt-[14px] flex flex-col gap-[8px] pb-[10px]">
        {READINESS_CHECKS.map((item, i) => {
          const isChecked = checked[i];
          return (
            <li
              key={item}
              className="rounded-[12px] border border-[#d7dee8] bg-white px-[12px] py-[10px]"
            >
              <label className="flex cursor-pointer flex-col gap-[6px]">
                <div className="flex items-start gap-[10px]">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggle(i)}
                    className="mt-[2px] ml-[4px] size-[20px] shrink-0 cursor-pointer rounded-[2.5px] border border-[#767676] accent-[#0b1220]"
                  />
                  <span className="text-[16px] font-normal leading-[24.8px] text-[#172033]">
                    {item}
                  </span>
                </div>
                <span className="pl-[4px] pt-[2px] text-[11.5px] font-semibold leading-[17.83px] text-[#667085]">
                  {isChecked ? "Confirmed (self-reported)" : "Unknown until checked"}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <p id="inCkN" className="mt-[14px] pt-[10px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
        {count} of {READINESS_CHECKS.length} — not an approval
      </p>
    </div>
  );
}
