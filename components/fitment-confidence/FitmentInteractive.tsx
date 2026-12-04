"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";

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

type FitmentCheckOutcome = {
  label: string;
  dotClass: string;
  textClass: string;
  detail: string;
  source: string;
};

export default function FitmentCompatibilityChecker() {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [engine, setEngine] = useState("");
  const [modified, setModified] = useState(false);
  const [outcome, setOutcome] = useState<FitmentCheckOutcome | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!make || !model || !year || !engine) {
      setOutcome({
        label: "More vehicle details needed",
        dotClass: "bg-[#C98200]",
        textClass: "text-[#7A5200]",
        detail:
          "Choose Make, Model, Year, and Engine to check compatibility for Front brake pad set EB-PAD-312.",
        source: "Configuration check · Example Brakes catalog",
      });
      return;
    }

    if (modified) {
      setOutcome({
        label: "Needs safety review",
        dotClass: "bg-[#B42318]",
        textClass: "text-[#B42318]",
        detail:
          "Modified brake systems cannot be confirmed from factory catalog data. Verify caliper and rotor dimensions before ordering.",
        source: "Safety-critical brake rule · Synthetic example",
      });
      return;
    }

    if (make === "Volkswagen" && model === "Golf" && engine === "1.0 TSI (115 hp)") {
      setOutcome({
        label: "Compatible with the selected configuration",
        dotClass: "bg-[#0F7B55]",
        textClass: "text-[#0F7B55]",
        detail:
          "Listed as compatible for factory 276 mm front discs on standard calipers. Confirm PR code / disc size on the vehicle.",
        source: "Example Brakes catalog · checked 6 Nov 2026",
      });
      return;
    }

    if (make === "BMW") {
      setOutcome({
        label: "Not compatible",
        dotClass: "bg-[#B42318]",
        textClass: "text-[#B42318]",
        detail:
          "EB-PAD-312 caliper carrier geometry does not match the selected BMW configuration.",
        source: "Example Brakes catalog · checked 6 Nov 2026",
      });
      return;
    }

    setOutcome({
      label: "Conflicting information",
      dotClass: "bg-[#B42318]",
      textClass: "text-[#B42318]",
      detail:
        "Catalog records list two different brake disc sizes for this trim. Confirm your disc diameter before ordering.",
      source: "Example Brakes catalog vs. seller note · synthetic",
    });
  };

  return (
    <div className="grid grid-cols-1 items-start gap-[14px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1.2fr)]">
      {/* Column 1: Example part card */}
      <article className="flex flex-col gap-[8px] rounded-[18px] border border-[#D7DEE8] bg-white p-[20px]">
        <figure className="relative h-[226.5px] w-full overflow-hidden rounded-[10px] bg-[#0F1A2E]">
          <Image
            src="/images/fitment-confidence/example-brake-pad-set-4a68b0.png"
            alt="Example brake pad set"
            fill
            sizes="(min-width: 1024px) 25vw, 100vw"
            className="object-cover"
          />
        </figure>

        <div className="flex flex-col gap-[3px] pt-[2.49px]">
          <p className="self-start">
            <span className="inline-flex items-center rounded-[4px] border border-dashed border-[#C9A227] bg-[#FFF3C4] px-[7px] pt-[1px] pb-[2.27px] text-[10.5px] font-extrabold leading-[16.27px] tracking-[0.05em] text-[#6A4A00] uppercase">
              Example part
            </span>
          </p>
          <h3 className="pb-[0.95px] text-[17.4px] font-bold leading-[20.97px] tracking-[-0.0215em] text-[#172033]">
            Front brake pad set
          </h3>
          <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
            Brand: Example Brakes · Part number EB-PAD-312
          </p>
        </div>
      </article>

      {/* Column 2: Form */}
      <form
        id="fcF"
        onSubmit={handleSubmit}
        className="flex flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[20px]"
      >
        <p
          style={{ fontWeight: 650 }}
          className="text-[13px] leading-[20.15px] text-[#172033]"
        >
          Select the vehicle you are fitting this part to.
        </p>

        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
          <div className="flex flex-col gap-[5px]">
            <label
              htmlFor="fcMk"
              style={{ fontWeight: 650 }}
              className="text-[13px] leading-[20.15px] text-[#172033]"
            >
              Make
            </label>
            <div className="relative">
              <select
                id="fcMk"
                value={make}
                onChange={(e) => setMake(e.target.value)}
                suppressHydrationWarning
                className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.37px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
              >
                <option value="">Choose</option>
                <option value="Volkswagen">Volkswagen</option>
                <option value="Ford">Ford</option>
                <option value="BMW">BMW</option>
                <option value="Toyota">Toyota</option>
              </select>
              <SelectChevron />
            </div>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label
              htmlFor="fcMd"
              style={{ fontWeight: 650 }}
              className="text-[13px] leading-[20.15px] text-[#172033]"
            >
              Model
            </label>
            <div className="relative">
              <select
                id="fcMd"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                suppressHydrationWarning
                className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.37px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
              >
                <option value="">Choose</option>
                <option value="Golf">Golf</option>
                <option value="Polo">Polo</option>
                <option value="Focus">Focus</option>
                <option value="3 Series">3 Series</option>
                <option value="Corolla">Corolla</option>
              </select>
              <SelectChevron />
            </div>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label
              htmlFor="fcYr"
              style={{ fontWeight: 650 }}
              className="text-[13px] leading-[20.15px] text-[#172033]"
            >
              Year
            </label>
            <div className="relative">
              <select
                id="fcYr"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                suppressHydrationWarning
                className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.37px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
              >
                <option value="">Choose</option>
                <option value="2019">2019</option>
                <option value="2020">2020</option>
                <option value="2021">2021</option>
                <option value="2022">2022</option>
              </select>
              <SelectChevron />
            </div>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label
              htmlFor="fcEn"
              style={{ fontWeight: 650 }}
              className="text-[13px] leading-[20.15px] text-[#172033]"
            >
              Engine
            </label>
            <div className="relative">
              <select
                id="fcEn"
                value={engine}
                onChange={(e) => setEngine(e.target.value)}
                suppressHydrationWarning
                className="w-full cursor-pointer appearance-none rounded-[12px] border border-[#D7DEE8] bg-white py-[10.37px] pr-[34px] pl-[12px] text-[15px] font-normal leading-[23.25px] text-[#172033] focus:border-[#0B1220] focus:outline-none"
              >
                <option value="">Choose</option>
                <option value="1.0 TSI (115 hp)">1.0 TSI (115 hp)</option>
                <option value="1.5 TSI (150 hp)">1.5 TSI (150 hp)</option>
                <option value="2.0 TDI (150 hp)">2.0 TDI (150 hp)</option>
              </select>
              <SelectChevron />
            </div>
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-[11px] py-[4px] pl-[4px]">
          <input
            id="fcMod"
            type="checkbox"
            checked={modified}
            onChange={(e) => setModified(e.target.checked)}
            suppressHydrationWarning
            className="mt-[4px] size-[16px] shrink-0 cursor-pointer rounded-[2.5px] border border-[#767676] accent-[#0B1220]"
          />
          <span className="text-[14px] font-semibold leading-[21.7px] text-[#172033]">
            My vehicle has been modified (for example, upgraded
            <br className="hidden xl:inline" /> brakes)
          </span>
        </label>

        <button
          type="submit"
          suppressHydrationWarning
          style={{ fontWeight: 650 }}
          className="w-full cursor-pointer rounded-full bg-[#F5B400] px-6 py-[10px] text-center text-[15px] leading-[23.25px] text-[#0B1220] transition-colors hover:bg-[#e5a800]"
        >
          Check compatibility
        </button>
      </form>

      {/* Column 3: Empty / Result box */}
      {!outcome ? (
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
              d="M15.9245 6.82634C15.726 7.02885 15.6148 7.30111 15.6148 7.58467C15.6148 7.86824 15.726 8.1405 15.9245 8.34301L17.6578 10.0763C17.8603 10.2748 18.1326 10.386 18.4161 10.386C18.6997 10.386 18.972 10.2748 19.1745 10.0763L23.2586 5.99217C23.8034 7.19596 23.9683 8.53718 23.7315 9.83708C23.4946 11.137 22.8672 12.3338 21.9329 13.2681C20.9986 14.2024 19.8018 14.8298 18.5019 15.0667C17.202 15.3035 15.8608 15.1386 14.657 14.5938L7.17114 22.0797C6.74017 22.5107 6.15564 22.7528 5.54614 22.7528C4.93665 22.7528 4.35212 22.5107 3.92114 22.0797C3.49017 21.6487 3.24805 21.0642 3.24805 20.4547C3.24805 19.8452 3.49017 19.2607 3.92114 18.8297L11.407 11.3438C10.8622 10.1401 10.6973 8.79884 10.9341 7.49893C11.171 6.19903 11.7984 5.00218 12.7327 4.06787C13.667 3.13357 14.8638 2.50619 16.1637 2.26935C17.4636 2.0325 18.8049 2.19744 20.0086 2.74217L15.9353 6.81551L15.9245 6.82634Z"
              stroke="#667085"
              strokeWidth="1.95"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-[16px] font-normal leading-[24.8px] text-[#667085]">
            Select a vehicle to check compatibility.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-[10px] rounded-[16px] border border-[#D7DEE8] bg-[#F6F8FB] p-[20px]">
          <p className={`inline-flex items-center gap-[5px] text-[14px] font-semibold leading-[21.7px] ${outcome.textClass}`}>
            <i
              aria-hidden="true"
              className={`inline-block size-[8px] shrink-0 rounded-[4px] ${outcome.dotClass}`}
            />
            <span>{outcome.label}</span>
          </p>
          <p className="text-[14px] font-normal leading-[21.7px] text-[#172033]">
            {outcome.detail}
          </p>
          <p className="text-[12.5px] font-normal leading-[19px] text-[#667085]">
            {outcome.source}
          </p>
          <button
            type="button"
            onClick={() => setOutcome(null)}
            suppressHydrationWarning
            className="self-start cursor-pointer text-[13px] font-semibold text-[#1D5FD1] underline underline-offset-2 hover:text-[#172033]"
          >
            Reset check
          </button>
        </div>
      )}
    </div>
  );
}
