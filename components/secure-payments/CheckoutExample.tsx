"use client";

import { useState } from "react";
import {
  BUYER_ORDER_ROWS,
  PAYMENT_STATUSES,
  SELLER_PAYOUT_ROWS,
  type PaymentStatusCode,
} from "./data";

type Perspective = "buyer" | "seller";
type PaymentMethod = "card" | "wallet";

type TimelineEntry = {
  id: number;
  label: string;
  detail: string;
};

const STATUS_MAP = Object.fromEntries(
  PAYMENT_STATUSES.map((s) => [s.code, s]),
) as Record<PaymentStatusCode, (typeof PAYMENT_STATUSES)[number]>;

export default function CheckoutExample() {
  const [perspective, setPerspective] = useState<Perspective>("buyer");
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [status, setStatus] = useState<PaymentStatusCode>("none");
  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);

  const activeStatus = STATUS_MAP[status];
  const rows = perspective === "buyer" ? BUYER_ORDER_ROWS : SELLER_PAYOUT_ROWS;

  const pushTimeline = (label: string, detail: string) => {
    setTimeline((prev) => [{ id: prev.length + 1, label, detail }, ...prev]);
  };

  const handleContinue = () => {
    if (status === "none" || status === "failed") {
      setStatus("waiting");
      pushTimeline(
        "Redirected to payment provider",
        method === "card"
          ? "Entered card details on the provider's secure page — waiting for bank check."
          : "Selected digital wallet on the provider's page — waiting for bank check.",
      );
      return;
    }
    if (status === "waiting" || status === "unknown") {
      setStatus("authorized");
      pushTimeline(
        "Bank approved amount (Authorized)",
        "Your bank approved £85.49. Waiting for provider capture confirmation.",
      );
      return;
    }
    if (status === "authorized") {
      setStatus("paid");
      pushTimeline(
        "Payment confirmed (Paid)",
        "The payment provider confirmed £85.49 was taken. Seller payout is scheduled separately.",
      );
    }
  };

  const handleSimulateUnknown = () => {
    setStatus("unknown");
    pushTimeline(
      "Status unknown",
      "No response received yet from the provider. Refresh status before trying again.",
    );
  };

  const handleSimulateFailed = () => {
    setStatus("failed");
    pushTimeline(
      "Not paid",
      "The bank or provider declined the attempt. Nothing was taken.",
    );
  };

  const handleReset = () => {
    setStatus("none");
    setTimeline([]);
  };

  const buttonLabel = (() => {
    if (status === "none" || status === "failed") return "Continue to secure payment";
    if (status === "waiting" || status === "unknown") return "Confirm bank check (simulate)";
    if (status === "authorized") return "Confirm provider capture (simulate)";
    return "Payment confirmed (example complete)";
  })();

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[14px] px-4 py-[72px] sm:px-[24px]">
      <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px] pb-[18.01px]">
        <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
          <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
          Example
        </p>
        <h2
          id="sy-demo-h"
          className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
        >
          Try the checkout example
        </h2>
        <p className="pt-[7.36px] pb-[0.93px]">
          <span className="inline-flex items-center rounded-[4px] border border-dashed border-[#C9A227] bg-[#FFF3C4] px-[7px] pt-[1px] pb-[2.27px] text-[10.5px] font-extrabold leading-[16.27px] tracking-[0.05em] text-[#6A4A00] uppercase">
            Synthetic — nothing is charged
          </span>
        </p>
      </header>

      {/* Perspective tabs */}
      <div
        role="tablist"
        aria-label="Perspective"
        className="flex items-center gap-[4px] overflow-x-auto border-b border-[#D7DEE8]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={perspective === "buyer"}
          onClick={() => setPerspective("buyer")}
          className={`cursor-pointer border-b-[3px] px-[14px] py-[10px] text-center text-[16px] font-bold leading-[24.8px] whitespace-nowrap transition-colors ${
            perspective === "buyer"
              ? "border-[#F5B400] text-[#172033]"
              : "border-transparent text-[#667085] hover:text-[#172033]"
          }`}
        >
          As the buyer
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={perspective === "seller"}
          onClick={() => setPerspective("seller")}
          className={`cursor-pointer border-b-[3px] px-[14px] py-[10px] text-center text-[16px] font-bold leading-[24.8px] whitespace-nowrap transition-colors ${
            perspective === "seller"
              ? "border-[#F5B400] text-[#172033]"
              : "border-transparent text-[#667085] hover:text-[#172033]"
          }`}
        >
          As the seller
        </button>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 items-start gap-[14px] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {/* Left card */}
        <div className="flex flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white px-[20px] pt-[19px] pb-[20px]">
          <h3
            id="syH"
            className="pb-[0.95px] text-[17.4px] font-bold leading-[20.97px] tracking-[-0.0215em] text-[#172033]"
          >
            {perspective === "buyer" ? "Review your order" : "Order & settlement summary"}
          </h3>

          <p className="pt-[1.1px]">
            <span className={`inline-flex items-center gap-[5px] text-[16px] leading-[24.8px] ${activeStatus.textClass}`}>
              <i aria-hidden="true" className={`inline-block size-[8px] shrink-0 rounded-[4px] ${activeStatus.dotClass}`} />
              <span>{activeStatus.label}</span>
            </span>
          </p>

          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <tbody>
                {rows.map((row) => {
                  const rowKey = row.labelLines.join(" ");
                  if (row.isTotal) {
                    return (
                      <tr key={rowKey} className="border-b border-[#D7DEE8]">
                        <th
                          scope="row"
                          className="w-[150px] px-[10px] py-[10px] align-top text-[16px] font-extrabold leading-[24.8px] text-[#667085]"
                        >
                          {row.labelLines.map((line, idx) => (
                            <span key={line}>
                              {idx > 0 && <br />}
                              {line}
                            </span>
                          ))}
                        </th>
                        <td className="px-[10px] py-[10px] align-top text-[16px] font-extrabold leading-[24.8px] text-[#172033]">
                          {row.amount}
                        </td>
                      </tr>
                    );
                  }

                  return (
                    <tr key={rowKey} className="border-b border-[#D7DEE8]">
                      <th
                        scope="row"
                        className="w-[150px] px-[10px] py-[9.5px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                      >
                        {row.labelLines.map((line, idx) => (
                          <span key={line}>
                            {idx > 0 && <br />}
                            {line}
                          </span>
                        ))}
                      </th>
                      <td className="px-[10px] py-[9.5px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                        {row.amount}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
            {perspective === "buyer"
              ? "You'll be charged £85.49 when your bank confirms. The seller is paid separately, later."
              : "Sellers only see order status updates once the provider confirms payment — never the buyer's card details."}
          </p>

          {perspective === "buyer" ? (
            <>
              <fieldset className="flex flex-col gap-[8px] pb-[14px]">
                <legend className="mb-[8px] text-[13px] font-bold leading-[20.15px] text-[#172033]">
                  Pay with
                </legend>
                <div className="flex flex-col gap-[4px]">
                  <label className="flex cursor-pointer items-center gap-[13px] pt-[4.77px] pb-[6.5px] pl-[5px]">
                    <input
                      type="radio"
                      name="payMethod"
                      value="card"
                      checked={method === "card"}
                      onChange={() => setMethod("card")}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`grid size-[18px] shrink-0 place-items-center rounded-full border bg-white ${
                        method === "card" ? "border-[#0B1220]" : "border-[#767676]"
                      }`}
                    >
                      {method === "card" && (
                        <span className="size-[10.8px] rounded-full bg-[#0B1220]" />
                      )}
                    </span>
                    <span className="text-[14.5px] font-normal leading-[22.48px] text-[#172033]">
                      Debit or credit card
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-[13px] pt-[4.77px] pb-[6.5px] pl-[5px]">
                    <input
                      type="radio"
                      name="payMethod"
                      value="wallet"
                      checked={method === "wallet"}
                      onChange={() => setMethod("wallet")}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`grid size-[18px] shrink-0 place-items-center rounded-full border bg-white ${
                        method === "wallet" ? "border-[#0B1220]" : "border-[#767676]"
                      }`}
                    >
                      {method === "wallet" && (
                        <span className="size-[10.8px] rounded-full bg-[#0B1220]" />
                      )}
                    </span>
                    <span className="text-[14.5px] font-normal leading-[22.48px] text-[#172033]">
                      Digital wallet
                    </span>
                  </label>
                </div>
              </fieldset>

              <button
                id="syGo"
                type="button"
                disabled={status === "paid"}
                onClick={handleContinue}
                style={{ fontWeight: 650 }}
                className="w-full cursor-pointer rounded-full bg-[#F5B400] px-6 py-[10px] text-center text-[15px] leading-[23.25px] text-[#0B1220] transition-colors hover:bg-[#e5a800] disabled:cursor-default disabled:opacity-70"
              >
                {buttonLabel}
              </button>

              {status !== "none" && (
                <div className="flex flex-wrap items-center gap-[8px] pt-[2px]">
                  {status === "waiting" && (
                    <>
                      <button
                        type="button"
                        onClick={handleSimulateUnknown}
                        className="cursor-pointer rounded-full border border-[#D7DEE8] bg-white px-3 py-1 text-[12px] font-semibold text-[#4A5670] transition-colors hover:border-[#172033] hover:text-[#172033]"
                      >
                        Simulate connection drop
                      </button>
                      <button
                        type="button"
                        onClick={handleSimulateFailed}
                        className="cursor-pointer rounded-full border border-[#D7DEE8] bg-white px-3 py-1 text-[12px] font-semibold text-[#B42318] transition-colors hover:border-[#B42318]"
                      >
                        Simulate declined
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-full border border-[#D7DEE8] bg-white px-3 py-1 text-[12px] font-semibold text-[#4A5670] transition-colors hover:border-[#172033] hover:text-[#172033]"
                  >
                    Reset example
                  </button>
                </div>
              )}

              <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
                You&apos;ll enter card details on the provider&apos;s page. DriverXtra never receives your full card number or security code.
              </p>
            </>
          ) : (
            <div className="flex flex-col gap-[10px] pt-[4px]">
              <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
                {status === "paid"
                  ? "Payment confirmed by provider. Dispatch only after the status shows Paid."
                  : "Wait until status is Paid before dispatching goods. Ready to pay, Waiting for your bank, and Status unknown do not guarantee funds."}
              </p>
              {status !== "none" && (
                <div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-full border border-[#D7DEE8] bg-white px-3 py-1 text-[12px] font-semibold text-[#4A5670] transition-colors hover:border-[#172033] hover:text-[#172033]"
                  >
                    Reset example
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right card */}
        <aside className="flex flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white px-[20px] pt-[19px] pb-[20px]">
          <h3 className="pb-[0.95px] text-[17.5px] font-bold leading-[20.97px] tracking-[-0.0214em] text-[#172033]">
            Payment timeline
          </h3>

          {timeline.length === 0 ? (
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              Nothing sent yet.
            </p>
          ) : (
            <ol className="flex flex-col gap-[10px]">
              {timeline.map((entry) => (
                <li
                  key={entry.id}
                  className="border-b border-[#D7DEE8] pb-[10px] last:border-b-0 last:pb-0"
                >
                  <p className="text-[13px] font-bold leading-[20.15px] text-[#172033]">
                    {entry.label}
                  </p>
                  <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
                    {entry.detail}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </aside>
      </div>
    </div>
  );
}
