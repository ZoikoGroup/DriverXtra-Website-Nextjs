"use client";

import { useState } from "react";
import Image from "next/image";
import {
  LISTING_CATEGORY_OPTIONS,
  SELLER_STATUS_OPTIONS,
  VERIFIED_SCOPE_ROWS,
  type SellerStatusKey,
} from "./data";

export function SellerStatusExample() {
  const [status, setStatus] = useState<SellerStatusKey>("verified");

  const scopeRows =
    status === "limited"
      ? [VERIFIED_SCOPE_ROWS[0]]
      : status === "verified"
        ? VERIFIED_SCOPE_ROWS
        : [];

  return (
    <>
      <fieldset className="rounded-[12px] border border-[#D7DEE8] bg-white px-[13px] pt-[10px] pb-[11px]">
        <legend className="px-[4px] text-[16px] font-bold leading-[24.8px] text-[#172033]">
          Status
        </legend>

        <div
          className="flex flex-wrap items-stretch gap-[8px]"
          role="radiogroup"
          aria-label="Status"
        >
          {SELLER_STATUS_OPTIONS.map((opt) => {
            const active = status === opt.key;
            return (
              <label key={opt.key} className="cursor-pointer">
                <input
                  type="radio"
                  name="partsSellerStatus"
                  value={opt.key}
                  checked={active}
                  onChange={() => setStatus(opt.key)}
                  suppressHydrationWarning
                  className="sr-only"
                />
                <span
                  style={{ fontWeight: 650 }}
                  className={`inline-flex items-center rounded-full border px-[16px] pt-[8.77px] pb-[10.23px] text-[14.5px] leading-[22.48px] transition-colors ${
                    active
                      ? "border-[#0B1220] bg-[#0B1220] text-white"
                      : "border-[#D7DEE8] bg-white text-[#172033] hover:border-[#0B1220]"
                  }`}
                >
                  {opt.label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <article className="flex w-full flex-col gap-[8px] rounded-[18px] border border-[#D7DEE8] bg-white p-[20px]">
        <div className="flex items-center gap-[12px]">
          <div className="grid size-[56px] shrink-0 place-items-center rounded-[14px] bg-[#0B1220] text-[20px] font-extrabold leading-[31px] text-[#F5B400]">
            EP
          </div>
          <div>
            <h3 className="text-[17.8px] font-bold leading-[20.97px] tracking-[-0.021em] text-[#172033]">
              Example Parts Co.
            </h3>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              Parts seller · Wakefield
            </p>
          </div>
        </div>

        {scopeRows.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-left">
              <caption className="py-[4px] text-left text-[14px] font-bold leading-[21.7px] text-[#172033]">
                Verified scope
              </caption>
              <thead>
                <tr className="border-b border-[#D7DEE8]">
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Category
                  </th>
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Condition
                  </th>
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Country
                  </th>
                </tr>
              </thead>
              <tbody>
                {scopeRows.map((row) => (
                  <tr key={row.category} className="border-b border-[#D7DEE8]">
                    <th
                      scope="row"
                      className="w-1/3 px-[10px] py-[10px] text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                    >
                      {row.category}
                    </th>
                    <td className="w-1/3 px-[10px] py-[10px] text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.condition}
                    </td>
                    <td className="w-1/3 px-[10px] py-[10px] text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.country}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-[12px] border border-[#D7DEE8] bg-[#F6F8FB] px-[14px] py-[12px] text-[13px] leading-[20.15px] text-[#4A5670]">
            {status === "not_verified"
              ? "No verified scope is active on this seller profile."
              : "Verification status couldn't load right now. Refresh later — never assume verified when unavailable."}
          </div>
        )}

        <dl className="grid grid-cols-1 gap-x-[16px] gap-y-[8px] pt-[2px] sm:grid-cols-[81.25px_minmax(0,1fr)]">
          <dt className="text-[14.5px] font-normal leading-[22.48px] text-[#667085]">
            Assessed
          </dt>
          <dd className="text-[14.5px] font-semibold leading-[22.48px] text-[#172033]">
            {status === "limited"
              ? "Business link and supplier invoices for routine maintenance parts only"
              : status === "not_verified"
                ? "No active assessment on file"
                : status === "unavailable"
                  ? "Status temporarily unavailable"
                  : "Business link, supplier invoices for the categories shown, returns process"}
          </dd>

          <dt className="text-[14.5px] font-normal leading-[22.48px] text-[#667085]">
            Criteria
          </dt>
          <dd className="text-[14.5px] font-semibold leading-[22.48px] text-[#172033]">
            {status === "not_verified"
              ? "Not applicable"
              : "PSV-DEMO-1.0 · approved 2 Oct 2026 · recheck by 2 Oct 2027"}
          </dd>

          <dt className="text-[14.5px] font-normal leading-[22.48px] text-[#667085]">
            Status as of
          </dt>
          <dd className="text-[14.5px] font-semibold leading-[22.48px] text-[#172033]">
            6 Nov 2026, 08:00
          </dd>
        </dl>
      </article>
    </>
  );
}

export function ListingScopeDemo() {
  const [categoryValue, setCategoryValue] = useState(
    LISTING_CATEGORY_OPTIONS[0].value,
  );
  const [showCovers, setShowCovers] = useState(false);

  const selected =
    LISTING_CATEGORY_OPTIONS.find((c) => c.value === categoryValue) ??
    LISTING_CATEGORY_OPTIONS[0];

  return (
    <>
      <div className="flex w-full max-w-[340px] flex-col gap-[5px] pt-[20px]">
        <label
          htmlFor="psCat"
          style={{ fontWeight: 650 }}
          className="text-[13px] leading-[20.15px] text-[#172033]"
        >
          Listing category
        </label>

        <div className="relative">
          <select
            id="psCat"
            value={categoryValue}
            onChange={(e) => {
              setCategoryValue(e.target.value);
              setShowCovers(false);
            }}
            suppressHydrationWarning
            className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.38px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
          >
            {LISTING_CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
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

      <article className="flex w-full max-w-[720px] flex-col gap-[12px] rounded-[18px] border border-[#D7DEE8] bg-white p-[20px] sm:flex-row">
        <figure className="relative size-[140px] shrink-0 overflow-hidden rounded-[10px] bg-[#0F1A2E]">
          <Image
            src="/images/parts-seller-verification/listing-routine-parts-295c2e.png"
            alt={selected.itemTitle}
            fill
            sizes="140px"
            className="object-cover"
          />
        </figure>

        <div className="flex flex-1 flex-col">
          <h3 className="text-[16px] font-bold leading-[24.8px] text-[#172033]">
            {selected.itemTitle}
          </h3>
          <p className="mt-[4px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
            Sold by Example Parts Co.
          </p>

          {selected.inScope ? (
            <div className="mt-[4px] flex flex-wrap items-center gap-[8px]">
              <span className="inline-flex items-center gap-[6px] rounded-full bg-[#0B1220] px-[9px] pt-[2.5px] pb-[2.88px]">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M13.3337 8.66566C13.3337 11.999 11.0003 13.6657 8.22699 14.6323C8.08177 14.6815 7.92402 14.6792 7.78033 14.6257C5.00033 13.6657 2.66699 11.999 2.66699 8.66566V3.999C2.66699 3.82219 2.73723 3.65262 2.86225 3.52759C2.98728 3.40257 3.15685 3.33233 3.33366 3.33233C4.66699 3.33233 6.33366 2.53233 7.49366 1.519C7.6349 1.39833 7.81456 1.33203 8.00033 1.33203C8.18609 1.33203 8.36576 1.39833 8.50699 1.519C9.67366 2.539 11.3337 3.33233 12.667 3.33233C12.8438 3.33233 13.0134 3.40257 13.1384 3.52759C13.2634 3.65262 13.3337 3.82219 13.3337 3.999V8.66566Z"
                    stroke="#F5B400"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6 8.0013L7.33333 9.33464L10 6.66797"
                    stroke="#F5B400"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[12.5px] font-extrabold leading-[19.38px] text-white">
                  Parts Seller Verified
                </span>
              </span>

              <button
                type="button"
                onClick={() => setShowCovers((v) => !v)}
                aria-expanded={showCovers}
                suppressHydrationWarning
                className="cursor-pointer text-[13px] font-semibold leading-[20.15px] text-[#1D5FD1] underline underline-offset-2 hover:text-[#172033]"
              >
                What this covers
              </button>
            </div>
          ) : (
            <p className="mt-[4px] text-[13px] font-semibold leading-[20.15px] text-[#4A5670]">
              No verification badge shown — this category is outside Example Parts Co.&apos;s verified scope.
            </p>
          )}

          {selected.inScope && showCovers && (
            <p className="mt-[6px] rounded-[8px] border border-[#D7DEE8] bg-[#F6F8FB] px-[10px] py-[8px] text-[12.5px] leading-[19px] text-[#4A5670]">
              Covers business link, supplier invoices, and returns process for New items in this category in the UK under PSV-DEMO-1.0.
            </p>
          )}

          <p className="mt-[6px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
            Fitment: check with your vehicle on the listing. Product authenticity isn&apos;t covered by
            <br className="hidden sm:inline" /> the seller badge.
          </p>
        </div>
      </article>
    </>
  );
}

export function PartsSellerDemoCenter() {
  const [signedIn, setSignedIn] = useState(false);

  if (signedIn) {
    return (
      <div className="flex flex-col items-start gap-[12px]">
        <div className="w-full rounded-[12px] border border-[#D7DEE8] bg-white p-[16px]">
          <p className="text-[14px] font-bold leading-[21.7px] text-[#172033]">
            Demo prototype: Authorized representative sign-in
          </p>
          <p className="mt-[4px] text-[13px] font-normal leading-[20.15px] text-[#4A5670]">
            Nothing is submitted or sent in this prototype. Real parts-seller applications require category, condition, country, and supply-source evidence review.
          </p>
        </div>
        <button
          id="psSign"
          type="button"
          onClick={() => setSignedIn(false)}
          suppressHydrationWarning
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
        Sign in with your parts seller account. Only authorized representatives can
        <br className="hidden sm:inline" /> apply.
      </p>
      <button
        id="psSign"
        type="button"
        onClick={() => setSignedIn(true)}
        suppressHydrationWarning
        style={{ fontWeight: 650 }}
        className="cursor-pointer rounded-full bg-[#F5B400] px-[20px] py-[10px] text-[15px] leading-[23.25px] text-[#0B1220] transition-colors hover:bg-[#e5a800]"
      >
        Sign in (demo)
      </button>
    </div>
  );
}
