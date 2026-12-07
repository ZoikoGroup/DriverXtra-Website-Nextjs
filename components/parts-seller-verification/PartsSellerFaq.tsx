"use client";

import { useState } from "react";
import { PARTS_SELLER_FAQS } from "./data";

export default function PartsSellerFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-[72px]">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-[48px] px-4 sm:px-[24px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="lg:sticky lg:top-28">
          <header className="flex flex-col gap-[5px] pt-[4.22px]">
            <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
              <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
              FAQ
            </p>
            <h2
              id="pv-faq-h"
              className="pb-[0.58px] text-[28px] font-bold leading-[1.23] tracking-[-0.0216em] text-[#172033] sm:text-[33.3px] sm:leading-[41.4px]"
            >
              Parts Seller Verification
              <br />
              questions
            </h2>
          </header>
        </div>

        <div className="w-full">
          {PARTS_SELLER_FAQS.map(({ q, aLines }, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={q} className="border-b border-[#D7DEE8]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  suppressHydrationWarning
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-[20px] text-left"
                >
                  <span className="text-[16.5px] font-bold leading-[27.13px] tracking-[-0.0106em] text-[#172033]">
                    {q}
                  </span>
                  <span
                    className={`grid size-[34px] shrink-0 place-items-center rounded-[17px] border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#F5B400] bg-[#F5B400]"
                        : "border-[#D7DEE8] bg-transparent"
                    }`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M7.99967 3.33203V12.6654M3.33301 7.9987H12.6663"
                        stroke="#172033"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="pr-[50px] pb-[20px]">
                    <p className="text-[16px] font-normal leading-[24.8px] text-[#3B4660]">
                      {aLines.map((line, idx) => (
                        <span key={line}>
                          {idx > 0 && <br className="hidden sm:inline" />}
                          {idx > 0 && " "}
                          {line}
                        </span>
                      ))}
                    </p>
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
