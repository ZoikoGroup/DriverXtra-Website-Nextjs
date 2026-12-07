"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ESCROW_TIMELINE_STEPS } from "./data";

function SelectChevron() {
  return (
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
  );
}

export function EscrowAvailabilityChecker() {
  const [itemType, setItemType] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [payMethod, setPayMethod] = useState("");
  const [checked, setChecked] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setChecked(true);
  };

  const reasons: string[] = [
    "No escrow provider is currently approved on DriverXtra.",
  ];
  if (!itemType || itemType === "parts-low" || itemType === "service") {
    reasons.push("Escrow would only be considered for eligible high-value orders (for example vehicles or qualifying parts orders), not routine services or small items.");
  }
  if (location === "cross-border") {
    reasons.push("Cross-border transactions depend on provider licensing in both countries and may not qualify.");
  }
  if (price && Number(price) < 500) {
    reasons.push("Lower-value amounts (under £500) would typically use standard checkout rather than escrow.");
  }
  if (payMethod === "cash" || payMethod === "finance") {
    reasons.push(
      payMethod === "cash"
        ? "Cash on collection happens outside checkout and cannot use escrow."
        : "Vehicle finance is paid directly by the lender to the seller — it is not held in escrow.",
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-[20px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <form
        id="esF"
        onSubmit={handleSubmit}
        className="flex flex-col gap-[14px] rounded-[18px] border border-[#D7DEE8] bg-white p-[20px]"
      >
        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-[5px] pb-[2px]">
            <label
              htmlFor="esC"
              style={{ fontWeight: 650 }}
              className="text-[13px] leading-[20.15px] text-[#172033]"
            >
              What are you buying?
            </label>
            <div className="relative">
              <select
                id="esC"
                value={itemType}
                onChange={(e) => setItemType(e.target.value)}
                suppressHydrationWarning
                className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.38px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
              >
                <option value="">Choose</option>
                <option value="vehicle">Vehicle</option>
                <option value="parts-high">High-value parts</option>
                <option value="parts-low">Routine parts</option>
                <option value="service">Automotive service</option>
              </select>
              <SelectChevron />
            </div>
          </div>

          <div className="flex flex-col gap-[5px] pb-[2px]">
            <label
              htmlFor="esM"
              style={{ fontWeight: 650 }}
              className="text-[13px] leading-[20.15px] text-[#172033]"
            >
              Where are buyer and seller?
            </label>
            <div className="relative">
              <select
                id="esM"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                suppressHydrationWarning
                className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.38px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
              >
                <option value="">Choose</option>
                <option value="uk">Both in United Kingdom</option>
                <option value="us">Both in United States</option>
                <option value="cross-border">Different countries</option>
              </select>
              <SelectChevron />
            </div>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label
              htmlFor="esA"
              style={{ fontWeight: 650 }}
              className="text-[13px] leading-[20.15px] text-[#172033]"
            >
              Approximate price
            </label>
            <div className="flex items-center overflow-hidden rounded-[10px] border border-[#D7DEE8] bg-white focus-within:border-[#0B1220]">
              <span className="px-[10px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
                £
              </span>
              <input
                id="esA"
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                suppressHydrationWarning
                className="h-[46px] w-full bg-white pr-[12px] text-[15px] font-normal text-[#172033] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label
              htmlFor="esP"
              style={{ fontWeight: 650 }}
              className="text-[13px] leading-[20.15px] text-[#172033]"
            >
              How would you pay?
            </label>
            <div className="relative">
              <select
                id="esP"
                value={payMethod}
                onChange={(e) => setPayMethod(e.target.value)}
                suppressHydrationWarning
                className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.38px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
              >
                <option value="">Choose</option>
                <option value="bank">Bank transfer</option>
                <option value="card">Debit or credit card</option>
                <option value="finance">Vehicle finance</option>
                <option value="cash">Cash on collection</option>
              </select>
              <SelectChevron />
            </div>
          </div>
        </div>

        <button
          type="submit"
          suppressHydrationWarning
          style={{ fontWeight: 650 }}
          className="w-full cursor-pointer rounded-full bg-[#0B1220] px-6 py-[10px] text-center text-[15px] leading-[23.25px] text-white transition-colors hover:bg-[#18233A]"
        >
          Check
        </button>
      </form>

      {!checked ? (
        <div className="flex flex-col items-center justify-center gap-[8px] rounded-[16px] border-2 border-dashed border-[#D7DEE8] bg-[#F6F8FB] p-[30px] text-center">
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M5.41667 11.918H20.5833C21.78 11.918 22.75 12.888 22.75 14.0846V21.668C22.75 22.8646 21.78 23.8346 20.5833 23.8346H5.41667C4.22005 23.8346 3.25 22.8646 3.25 21.668V14.0846C3.25 12.888 4.22005 11.918 5.41667 11.918Z"
              stroke="#667085"
              strokeWidth="1.95"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.58398 11.918V7.58464C7.58398 6.14805 8.15467 4.7703 9.17049 3.75447C10.1863 2.73865 11.5641 2.16797 13.0007 2.16797C14.4372 2.16797 15.815 2.73865 16.8308 3.75447C17.8466 4.7703 18.4173 6.14805 18.4173 7.58464V11.918"
              stroke="#667085"
              strokeWidth="1.95"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-[16px] font-normal leading-[24.8px] text-[#667085]">
            See whether escrow could apply.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-[10px] rounded-[16px] border border-[#D7DEE8] bg-white p-[20px]">
          <p className="text-[16px] font-bold leading-[24.8px] text-[#172033]">
            Escrow is not available right now
          </p>
          <ul className="flex list-disc flex-col gap-[6px] pl-[18px] text-[14px] leading-[21.7px] text-[#4A5670]">
            {reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setChecked(false)}
            suppressHydrationWarning
            className="self-start cursor-pointer text-[13px] font-semibold text-[#1D5FD1] underline underline-offset-2 hover:text-[#172033]"
          >
            Clear check
          </button>
        </div>
      )}
    </div>
  );
}

export function EscrowTimelineDemo() {
  const [stepIndex, setStepIndex] = useState(0);
  const current = ESCROW_TIMELINE_STEPS[stepIndex];
  const isLast = stepIndex === ESCROW_TIMELINE_STEPS.length - 1;

  return (
    <div id="esTL" className="flex flex-col gap-[12px]">
      <ol
        aria-label="Example escrow timeline"
        className="flex flex-wrap items-stretch gap-[6px]"
      >
        {ESCROW_TIMELINE_STEPS.map((step, idx) => {
          const active = idx === stepIndex;
          return (
            <li key={step.label} className="flex">
              <button
                type="button"
                onClick={() => setStepIndex(idx)}
                suppressHydrationWarning
                style={{ fontWeight: 650 }}
                className={`cursor-pointer rounded-full border px-[10px] pt-[3.5px] pb-[3.64px] text-[14px] leading-[21.7px] transition-colors ${
                  active
                    ? "border-[#0B1220] bg-[#0B1220] text-white"
                    : "border-[#D7DEE8] bg-transparent text-[#667085] hover:border-[#0B1220] hover:text-[#172033]"
                }`}
              >
                {step.label}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="flex w-full max-w-[760px] flex-col gap-[7.4px] rounded-[18px] border border-[#D7DEE8] bg-white px-[20px] pt-[19px] pb-[20px]">
        <h3
          id="esNow"
          className="pb-[0.95px] text-[17.5px] font-bold leading-[20.97px] tracking-[-0.0214em] text-[#172033]"
        >
          {current.label}
        </h3>

        <p className="text-[16px] font-normal leading-[24.8px] text-[#172033]">
          {current.lines.map((line, idx) => (
            <span key={line}>
              {idx > 0 && (
                <>
                  <br className="hidden sm:inline" />{" "}
                </>
              )}
              {line}
            </span>
          ))}
        </p>

        <div className="flex flex-wrap items-center gap-[8px] pt-[4.61px]">
          <button
            id="esNext"
            type="button"
            onClick={() => setStepIndex(isLast ? 0 : stepIndex + 1)}
            suppressHydrationWarning
            style={{ fontWeight: 650 }}
            className="cursor-pointer rounded-full bg-[#F5B400] px-[14px] pt-[6.65px] pb-[7.35px] text-[14px] leading-[21.7px] text-[#0B1220] transition-colors hover:bg-[#e5a800]"
          >
            {isLast ? "Start over" : "Next step"}
          </button>

          {stepIndex > 0 && (
            <button
              type="button"
              onClick={() => setStepIndex(stepIndex - 1)}
              suppressHydrationWarning
              style={{ fontWeight: 650 }}
              className="cursor-pointer rounded-full border border-[#D7DEE8] bg-white px-[14px] pt-[6.65px] pb-[7.35px] text-[14px] leading-[21.7px] text-[#172033] transition-colors hover:border-[#0B1220]"
            >
              Previous step
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ReportScamActions() {
  const [showTip, setShowTip] = useState(false);

  return (
    <div className="flex flex-col gap-[6px]">
      <div className="flex flex-wrap items-center gap-[8px] pt-[4px]">
        <button
          id="esRep"
          type="button"
          onClick={() => setShowTip((v) => !v)}
          aria-expanded={showTip}
          suppressHydrationWarning
          style={{ fontWeight: 650 }}
          className="cursor-pointer rounded-full bg-[#F5B400] px-[14px] pt-[6.66px] pb-[7.34px] text-[14px] leading-[21.7px] text-[#0B1220] transition-colors hover:bg-[#e5a800]"
        >
          Report fake escrow
        </button>

        <Link
          href="/report-a-fraud"
          style={{ fontWeight: 650 }}
          className="inline-flex items-center justify-center rounded-full border border-[#D7DEE8] bg-white px-[14px] pt-[6.66px] pb-[7.34px] text-[14px] leading-[21.7px] text-[#172033] transition-colors hover:border-[#172033]"
        >
          Report Fraud
        </Link>
      </div>

      {showTip && (
        <div className="mt-[4px] rounded-[12px] border border-[#D7DEE8] bg-white p-[14px] text-[13px] leading-[20.15px] text-[#4A5670]">
          Do not send money or reply to the external link. Save the URL, email headers, or chat messages and submit them on{" "}
          <Link
            href="/report-a-fraud"
            className="font-semibold text-[#172033] underline underline-offset-2"
          >
            Report Fraud
          </Link>
          .
        </div>
      )}

      <p className="pt-[6px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
        You don&apos;t need a transaction reference to report.
      </p>
    </div>
  );
}
