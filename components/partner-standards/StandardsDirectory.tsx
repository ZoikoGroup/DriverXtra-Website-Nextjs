"use client";

import { useState } from "react";
import { usePartnerStandardsFilter } from "./MarketContext";
import { STANDARD_CATEGORIES, STANDARDS_LIST, type StandardCategory } from "./data";

export default function StandardsDirectory() {
  const { partnerType } = usePartnerStandardsFilter();
  const [selectedCategory, setSelectedCategory] = useState<StandardCategory>("All standards");

  const filtered = STANDARDS_LIST.filter((item) => {
    const matchesCategory =
      selectedCategory === "All standards" || item.category === selectedCategory;
    const matchesPartner =
      partnerType === "all" ||
      item.appliesToTypes === "all" ||
      item.appliesToTypes.includes(partnerType);
    return matchesCategory && matchesPartner;
  });

  return (
    <section id="st-cat" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
      <div className="mx-auto max-w-[1280px]">
        <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
          <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4a5670]">
            <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
            Standards
          </p>
          <h2
            id="st-cat-h"
            className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
          >
            The standards
          </h2>
        </header>

        {/* Standard sections chips */}
        <div className="mt-[32px] flex flex-wrap gap-[8px]">
          {STANDARD_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] cursor-pointer rounded-full border px-[14px] py-[6px] text-center text-[16px] font-semibold leading-[24.8px] transition-colors ${
                  active
                    ? "border-[#0b1220] bg-[#0b1220] text-white"
                    : "border-[#d7dee8] bg-white text-[#172033] hover:border-[#172033]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p id="stN" className="mt-[20px] text-[16px] font-normal leading-[24.8px] text-[#172033]">
          {filtered.length} {filtered.length === 1 ? "standard" : "standards"} shown
        </p>

        <ul className="grid grid-cols-1 items-stretch gap-[12px] pt-[12px] lg:grid-cols-2">
          {filtered.map((item) => (
            <li
              key={item.id}
              className="flex h-full flex-col gap-[5px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]"
            >
              <p className="flex items-center gap-[8px] text-[12px] font-bold leading-[18.6px] text-[#4a5670]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
                {item.eyebrow}
              </p>
              <p className="text-[15.5px] font-semibold leading-[24px] text-[#4a5670]">
                {item.requirement}
              </p>
              <p className="pt-[1px] text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
                <strong className="font-bold">Applies to:</strong> {item.appliesToLabel}{" "}
                <strong className="font-bold">Why:</strong> {item.why}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
