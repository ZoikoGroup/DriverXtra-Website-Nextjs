"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PLACEMENT_INTERESTS } from "./data";

export default function AdvertisingEnquiryForm() {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleType, setRoleType] = useState("own");
  const [objective, setObjective] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [consentRequired, setConsentRequired] = useState(false);
  const [consentUpdates, setConsentUpdates] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !name.trim() || !email.trim()) {
      setStatusMessage({
        type: "error",
        text: "Please enter your company name, name, and work email.",
      });
      return;
    }
    if (!consentRequired) {
      setStatusMessage({
        type: "error",
        text: "Please confirm that DriverXtra may contact you about this enquiry.",
      });
      return;
    }
    setStatusMessage({
      type: "success",
      text: "Enquiry recorded locally for preview — no live submission endpoint is connected yet.",
    });
  };

  return (
    <form
      id="avF"
      onSubmit={handleSubmit}
      className="flex w-full max-w-[900px] flex-col gap-[12px] rounded-[18px] border border-[#d7dee8] bg-white px-[20px] pt-[32px] pb-[22px]"
    >
      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
        <div id="f-avCo" className="flex flex-col gap-[5px]">
          <label
            htmlFor="avCo"
            className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
          >
            Company name
          </label>
          <input
            id="avCo"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="h-[46px] min-h-[46px] w-full rounded-[12px] border border-[#d7dee8] bg-white px-[12px] text-[15px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
          />
        </div>

        <div id="f-avNm" className="flex flex-col gap-[5px]">
          <label
            htmlFor="avNm"
            className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
          >
            Your name
          </label>
          <input
            id="avNm"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-[46px] min-h-[46px] w-full rounded-[12px] border border-[#d7dee8] bg-white px-[12px] text-[15px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
          />
        </div>

        <div id="f-avEm" className="flex flex-col gap-[5px]">
          <label
            htmlFor="avEm"
            className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
          >
            Work email
          </label>
          <input
            id="avEm"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-[46px] min-h-[46px] w-full rounded-[12px] border border-[#d7dee8] bg-white px-[12px] text-[15px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
          />
        </div>

        <div className="flex flex-col gap-[5px]">
          <label
            htmlFor="avTy"
            className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
          >
            You are
          </label>
          <div className="relative">
            <select
              id="avTy"
              value={roleType}
              onChange={(e) => setRoleType(e.target.value)}
              className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
            >
              <option value="own">Advertising our own business</option>
              <option value="agency">Agency acting for a client</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
          </div>
        </div>
      </div>

      <div id="f-avOb" className="flex flex-col gap-[5px]">
        <label
          htmlFor="avOb"
          className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
        >
          What would you like to achieve?
        </label>
        <textarea
          id="avOb"
          rows={3}
          value={objective}
          onChange={(e) => setObjective(e.target.value)}
          className="min-h-[96.39px] w-full rounded-[12px] border border-[#d7dee8] bg-white p-[12px] text-[15px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
        />
        <p className="pt-[4.8px] text-[12px] font-normal leading-[18.6px] text-[#667085]">
          Don&apos;t include customer data or confidential pricing.
        </p>
      </div>

      <fieldset className="flex flex-col pb-[14px]">
        <legend className="text-[13px] font-bold leading-[20.15px] text-[#172033]">
          Interested in (optional)
        </legend>
        <div className="grid grid-cols-1 gap-[6px] pt-[8px] sm:grid-cols-2">
          {PLACEMENT_INTERESTS.map((item) => (
            <label
              key={item}
              className="flex min-h-[34px] cursor-pointer items-center gap-[13px] pl-[4px]"
            >
              <input
                type="checkbox"
                checked={interests.includes(item)}
                onChange={() => toggleInterest(item)}
                className="size-[18px] shrink-0 cursor-pointer rounded-[2.5px] border border-[#767676] accent-[#0b1220]"
              />
              <span className="text-[14.5px] font-normal leading-[22.48px] text-[#172033]">
                {item}
              </span>
            </label>
          ))}
        </div>
        <p className="pt-[4px] text-[16px] font-normal leading-[24.8px] text-[#172033]">
          This doesn&apos;t reserve inventory.
        </p>
      </fieldset>

      <label
        id="f-avC1"
        className="flex min-h-[46px] cursor-pointer items-center gap-[10px] rounded-[10px] border border-[#d7dee8] bg-white px-[12px] py-[9px]"
      >
        <input
          id="avC1"
          type="checkbox"
          checked={consentRequired}
          onChange={(e) => setConsentRequired(e.target.checked)}
          className="ml-[4px] size-[20px] shrink-0 cursor-pointer rounded-[2.5px] border border-[#767676] accent-[#0b1220]"
        />
        <span className="text-[14.5px] font-normal leading-[22.48px] text-[#172033]">
          DriverXtra may contact me about this enquiry.{" "}
          <span className="text-[13px] leading-[20.15px] text-[#667085]">(Required)</span>
        </span>
      </label>

      <label className="flex min-h-[46px] cursor-pointer items-center gap-[10px] rounded-[10px] border border-[#d7dee8] bg-white px-[12px] py-[9px]">
        <input
          id="avC2"
          type="checkbox"
          checked={consentUpdates}
          onChange={(e) => setConsentUpdates(e.target.checked)}
          className="ml-[4px] size-[20px] shrink-0 cursor-pointer rounded-[2.5px] border border-[#767676] accent-[#0b1220]"
        />
        <span className="text-[14.5px] font-normal leading-[22.48px] text-[#172033]">
          Send me occasional updates about advertising.{" "}
          <span className="text-[13px] leading-[20.15px] text-[#667085]">(Optional)</span>
        </span>
      </label>

      <p className="pt-[10px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
        How we use your details:{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#172033]">
          Privacy Policy
        </Link>
        .
      </p>

      {statusMessage && (
        <p
          className={`text-[13px] font-medium ${
            statusMessage.type === "error" ? "text-[#b42318]" : "text-[#0f7b55]"
          }`}
        >
          {statusMessage.text}
        </p>
      )}

      <button
        type="submit"
        className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#f5b400] px-[24px] py-[10px] text-[15px] font-semibold leading-[23.25px] text-[#0b1220] transition-opacity hover:opacity-95"
      >
        Send enquiry
      </button>
    </form>
  );
}
