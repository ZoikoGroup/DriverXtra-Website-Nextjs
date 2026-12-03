"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PARTNER_STANDARDS_FAQS } from "./data";

export default function PartnerStandardsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="st-faq" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
      <div className="mx-auto grid max-w-[1280px] items-start gap-[48px] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4a5670]">
              <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
              FAQ
            </p>
            <h2
              id="st-faq-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Partner Standards questions
            </h2>
          </header>
        </div>

        <div className="w-full">
          {PARTNER_STANDARDS_FAQS.map(({ q, a }, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={q} className="border-b border-[#d7dee8]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-[20px] text-left"
                >
                  <span className="text-[16.4px] font-bold leading-[27.13px] tracking-[-0.175px] text-[#172033]">
                    {q}
                  </span>
                  <span
                    className={`grid size-[34px] shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#f5b400] bg-[#f5b400] text-[#172033]"
                        : "border-[#d7dee8] bg-white text-[#172033]"
                    }`}
                  >
                    <Plus className="size-[16px]" strokeWidth={2} />
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-[20px] pr-[50px]">
                    <p className="text-[16px] font-normal leading-[24.8px] text-[#3b4660]">{a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
