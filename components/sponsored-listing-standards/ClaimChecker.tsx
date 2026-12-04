"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, FileText } from "lucide-react";

type Finding = {
  phrase: string;
  guidance: string;
};

const CLAIM_RULES: { pattern: RegExp; phrase: string; guidance: string }[] = [
  {
    pattern: /\b(best|cheapest|lowest|guaranteed|price match)\b/i,
    phrase: "Comparative or guarantee price claim",
    guidance: "Show the full price, its source matching the landing page, and remove unverified “best/cheapest” wording.",
  },
  {
    pattern: /\b(apr|0%|finance|monthly|lease)\b/i,
    phrase: "Finance or APR claim",
    guidance: "Name the regulated provider and include any representative example required for the market.",
  },
  {
    pattern: /\b(like new|mint|immaculate|mileage|miles|km)\b/i,
    phrase: "Mileage or condition claim",
    guidance: "Back condition claims with a dated odometer reading and an honest, specific description.",
  },
  {
    pattern: /\b(warranty|warranties|covered)\b/i,
    phrase: "Warranty claim",
    guidance: "State the provider, scope, and duration clearly — service contracts must not be described as insurance.",
  },
];

export default function ClaimChecker() {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);
  const [findings, setFindings] = useState<Finding[]>([]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setChecked(false);
      setFindings([]);
      return;
    }
    const matched = CLAIM_RULES.filter((r) => r.pattern.test(trimmed)).map(({ phrase, guidance }) => ({
      phrase,
      guidance,
    }));
    setFindings(matched);
    setChecked(true);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-[20px] pt-[18px] lg:grid-cols-[1.2fr_1fr]">
      <form
        id="slF"
        onSubmit={handleSubmit}
        className="flex flex-col gap-[14px] rounded-[18px] border border-[#d7dee8] bg-white p-[20px]"
      >
        <div className="flex flex-col gap-[5px]">
          <label
            htmlFor="slT"
            className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
          >
            Paste your ad headline or text
          </label>
          <textarea
            id="slT"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Best price guaranteed — 0% APR, like new!"
            className="min-h-[100px] w-full rounded-[12px] border border-[#d7dee8] bg-white px-[12px] py-[10px] text-[16px] font-normal leading-[24.8px] text-[#172033] placeholder:text-[#98a2b3] outline-none transition-colors focus:border-[#172033]"
          />
          <p className="pt-[4.8px] text-[12px] font-normal leading-[18.6px] text-[#667085]">
            Checked in your browser only. Nothing is saved or sent.
          </p>
        </div>

        <button
          type="submit"
          className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#0b1220] px-[24px] py-[10px] text-[15px] font-semibold leading-[23.25px] text-white transition-opacity hover:opacity-90"
        >
          Check for claims
        </button>
      </form>

      <div className="flex min-h-[118px] flex-col items-center justify-center gap-[8px] rounded-[16px] border-2 border-dashed border-[#d7dee8] bg-[#f6f8fb] p-[30px]">
        {!checked ? (
          <>
            <FileText className="size-[26px] text-[#98a2b3]" strokeWidth={1.75} />
            <p className="text-center text-[16px] font-normal leading-[24.8px] text-[#667085]">
              See which phrases would need evidence or rewording.
            </p>
          </>
        ) : findings.length > 0 ? (
          <div className="w-full space-y-2.5 text-left">
            <p className="flex items-center gap-2 text-[14px] font-bold text-[#172033]">
              <AlertCircle className="size-4 shrink-0 text-[#c98200]" />
              {findings.length} {findings.length === 1 ? "claim area" : "claim areas"} flagged for evidence:
            </p>
            <ul className="space-y-2">
              {findings.map((f) => (
                <li key={f.phrase} className="rounded-[10px] border border-[#d7dee8] bg-white p-3">
                  <p className="text-[13px] font-semibold text-[#172033]">{f.phrase}</p>
                  <p className="mt-0.5 text-[12.5px] leading-[18px] text-[#4a5670]">{f.guidance}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-center">
            <CheckCircle2 className="size-[26px] text-[#0f7b55]" strokeWidth={1.8} />
            <p className="text-[15px] font-normal leading-[23px] text-[#172033]">
              No common superlative, finance, condition, or warranty trigger phrases detected — ensure all stated facts still match your source record.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
