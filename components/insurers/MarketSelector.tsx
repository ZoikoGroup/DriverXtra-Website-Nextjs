"use client";

import { ChevronDown } from "lucide-react";
import { useInsurerMarket } from "./MarketContext";

export default function MarketSelector() {
  const { country, setCountry, insuranceClass, setInsuranceClass, role, setRole } = useInsurerMarket();

  return (
    <section className="bg-white px-4 sm:px-6 lg:px-[80px]">
      <div className="mx-auto max-w-[1280px] py-[24px]">
        <div className="rounded-[18px] border border-[#d7dee8] bg-white p-[20px]">
          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3 lg:grid-cols-6">
            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="inMk"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                Country
              </label>
              <div className="relative">
                <select
                  id="inMk"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
                >
                  <option value="">Choose a country</option>
                  <option value="uk">United Kingdom</option>
                  <option value="us">United States</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
              </div>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="inCl"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                Insurance class
              </label>
              <div className="relative">
                <select
                  id="inCl"
                  value={insuranceClass}
                  onChange={(e) => setInsuranceClass(e.target.value)}
                  className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
                >
                  <option value="">Choose a class</option>
                  <option value="personal">Personal motor</option>
                  <option value="commercial">Commercial motor</option>
                  <option value="fleet">Fleet</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
              </div>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="inRo"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                Your role
              </label>
              <div className="relative">
                <select
                  id="inRo"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
                >
                  <option value="">Choose a role</option>
                  <option value="underwriter">Underwriter (Insurer)</option>
                  <option value="mga">MGA / Coverholder</option>
                  <option value="intermediary">Broker / Intermediary</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
              </div>
            </div>
          </div>

          <div id="inCtx" className="mt-[14px] pt-[8px]">
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              Choose a country, class and role. Nothing is assumed from your location.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
