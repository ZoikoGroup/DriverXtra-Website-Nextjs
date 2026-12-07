"use client";

import { useState } from "react";
import { BADGE_STATE_OPTIONS, type BadgeStateKey } from "./data";

export function BadgePreviewExample() {
  const [badgeState, setBadgeState] = useState<BadgeStateKey>("active");
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <fieldset className="rounded-[12px] border border-[#D7DEE8] bg-white px-[13px] pt-[10px] pb-[11px]">
        <legend className="px-[4px] text-[16px] font-bold leading-[24.8px] text-[#172033]">
          Badge state
        </legend>

        <div className="flex flex-wrap items-stretch gap-[8px]" role="radiogroup" aria-label="Badge state">
          {BADGE_STATE_OPTIONS.map((opt) => {
            const active = badgeState === opt.key;
            return (
              <label key={opt.key} className="cursor-pointer">
                <input
                  type="radio"
                  name="badgeState"
                  value={opt.key}
                  checked={active}
                  onChange={() => {
                    setBadgeState(opt.key);
                    setShowDetails(false);
                  }}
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

      <article className="flex w-full max-w-[720px] flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[20px]">
        <div className="flex items-center gap-[12px]">
          <div className="grid size-[56px] shrink-0 place-items-center rounded-[14px] bg-[#0B1220] text-[20px] font-extrabold leading-[31px] text-[#F5B400]">
            SM
          </div>
          <div>
            <h3 className="text-[17.8px] font-bold leading-[20.97px] tracking-[-0.021em] text-[#172033]">
              Sample Motors A.
            </h3>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              Private seller · Leeds · joined 2024
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-[10px]">
          {badgeState === "active" && (
            <>
              <span className="inline-flex items-center gap-[6px] rounded-full bg-[#0B1220] px-[12px] py-[5px]">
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
                <span className="text-[14px] font-extrabold leading-[21.7px] text-white">
                  Verified Seller
                </span>
              </span>

              <button
                id="vsDet"
                type="button"
                onClick={() => setShowDetails((v) => !v)}
                aria-expanded={showDetails}
                className="cursor-pointer text-[13px] font-semibold leading-[20.15px] text-[#1D5FD1] underline underline-offset-2 hover:text-[#172033]"
              >
                View what this seller verification covers
              </button>
            </>
          )}

          {badgeState === "expired" && (
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              No badge shown — expired seller verification badges disappear immediately until re-checked.
            </p>
          )}

          {badgeState === "none" && (
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              No verification badge on this profile. Absence of a badge means checks were not completed or not active here.
            </p>
          )}

          {badgeState === "unavailable" && (
            <p className="text-[13px] font-normal leading-[20.15px] text-[#7A5200]">
              Verification status couldn&apos;t load right now. Refresh later — never assume verified when status is unavailable.
            </p>
          )}
        </div>

        {badgeState === "active" && showDetails && (
          <div className="mt-[2px] rounded-[12px] border border-[#D7DEE8] bg-[#F6F8FB] p-[14px] text-[13px] leading-[20.15px] text-[#4A5670]">
            <p className="font-bold text-[#172033]">Scope &amp; policy details (synthetic example)</p>
            <p className="mt-[4px]">
              Policy v2.1 · Completed 2 Nov 2026 · Valid until 2 Nov 2027 · Private seller account · United Kingdom. Does not verify individual listings, vehicle condition, or payment protection.
            </p>
          </div>
        )}
      </article>
    </>
  );
}

export function SellerDemoCenter() {
  const [signedIn, setSignedIn] = useState(false);

  if (signedIn) {
    return (
      <div className="flex flex-col items-start gap-[12px]">
        <div className="w-full rounded-[12px] border border-[#D7DEE8] bg-[#F6F8FB] p-[16px]">
          <p className="text-[14px] font-bold leading-[21.7px] text-[#172033]">
            Demo seller status: Eligible to begin checks
          </p>
          <p className="mt-[4px] text-[13px] font-normal leading-[20.15px] text-[#4A5670]">
            Prototype preview only — no files leave your browser and no live verification submission is active.
          </p>
        </div>
        <button
          id="vsSign"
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
        Sign in to your seller account to see eligibility and your private status.
      </p>
      <button
        id="vsSign"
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
