"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  DEALER_BRANCHES,
  OPENING_HOURS,
  STOREFRONT_VEHICLES,
} from "./data";

export default function StorefrontExplorer() {
  const [branchId, setBranchId] = useState("leeds");
  const [query, setQuery] = useState("");
  const [powertrain, setPowertrain] = useState("Any");
  const [maxPrice, setMaxPrice] = useState("Any");
  const [sort, setSort] = useState("recent");
  const [askedId, setAskedId] = useState<string | null>(null);

  const currentBranch =
    DEALER_BRANCHES.find((b) => b.id === branchId) ?? DEALER_BRANCHES[0];

  const filteredVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = STOREFRONT_VEHICLES.filter((v) => {
      if (branchId === "bradford") {
        // Synthetic demo keeps the 4 Leeds branch vehicles visible unless switched,
        // or shows Bradford branch inventory if added.
        return true;
      }
      if (q && !`${v.title} ${v.powertrain} ${v.stock}`.toLowerCase().includes(q)) {
        return false;
      }
      if (powertrain !== "Any" && v.powertrain !== powertrain) {
        return false;
      }
      if (maxPrice !== "Any" && v.price > Number(maxPrice)) {
        return false;
      }
      return true;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [branchId, query, powertrain, maxPrice, sort]);

  return (
    <section className="bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
      <div id="dfBody" className="mx-auto flex max-w-[1280px] flex-col gap-[14px]">
        {/* Dealer Header */}
        <header className="flex flex-wrap items-center justify-between gap-[14px]">
          <div className="flex items-center gap-[14px]">
            <div className="grid size-[56px] shrink-0 place-items-center rounded-[14px] bg-[#0b1220] text-[20px] font-extrabold leading-[31px] text-[#f5b400]">
              EM
            </div>
            <div className="flex flex-col gap-[2px]">
              <h2
                id="df-main-h"
                className="text-[23.3px] font-bold leading-[26.88px] tracking-[-0.48px] text-[#172033]"
              >
                Example Motors Ltd
              </h2>
              <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
                Registered business name. Details last updated 5 Nov 2026.
              </p>
            </div>
          </div>

          <div className="flex w-full min-w-[240px] flex-col gap-[5px] sm:w-[240px]">
            <label
              htmlFor="dfBr"
              className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
            >
              Branch
            </label>
            <div className="relative">
              <select
                id="dfBr"
                value={branchId}
                onChange={(e) => setBranchId(e.target.value)}
                className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
              >
                {DEALER_BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
            </div>
          </div>
        </header>

        {/* 3 Equal-Height Info Cards */}
        <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-3">
          <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
            <h3 className="text-[15px] font-bold leading-[17.92px] tracking-[-0.32px] text-[#172033]">
              About this dealer
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
              Family-run dealer selling quality used cars since 2004.
            </p>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
              Description written by the dealer and reviewed against listing policy.
            </p>
          </article>

          <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
            <h3 className="text-[15.1px] font-bold leading-[17.92px] tracking-[-0.32px] text-[#172033]">
              Opening hours
            </h3>
            <table className="w-full border-collapse text-left text-[14px] leading-[21.7px]">
              <tbody>
                {OPENING_HOURS.map(({ day, hours }) => (
                  <tr key={day}>
                    <th className="w-[140px] py-[2px] pr-[14px] font-semibold text-[#172033]">
                      {day}
                    </th>
                    <td className="py-[2px] font-normal text-[#172033]">{hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
              Opening hours don&apos;t mean a car is available — check each listing.
            </p>
          </article>

          <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
            <h3 className="text-[15.3px] font-bold leading-[17.92px] tracking-[-0.32px] text-[#172033]">
              Address
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
              {currentBranch.address}
            </p>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
              Map links aren&apos;t available in this preview.
            </p>

            <h3 className="pt-[7px] text-[14.8px] font-bold leading-[17.92px] tracking-[-0.32px] text-[#172033]">
              Trust details
            </h3>
            <p className="text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
              No verification badge is shown, because no independent check has been recorded.{" "}
              <Link
                href="/dealer-verification"
                className="underline underline-offset-2 hover:text-[#172033]"
              >
                What dealer verification means
              </Link>{" "}
              ·{" "}
              <Link
                href="/verified-transaction-reviews"
                className="underline underline-offset-2 hover:text-[#172033]"
              >
                Reviews
              </Link>
            </p>
          </article>
        </div>

        {/* Vehicles at this branch */}
        <div className="flex flex-col gap-[6px] pt-[4px]">
          <h3
            id="dfInvH"
            className="text-[18.6px] font-bold leading-[22.4px] tracking-[-0.4px] text-[#172033]"
          >
            Vehicles at this branch
          </h3>

          <form
            id="dfF"
            onSubmit={(e) => e.preventDefault()}
            className="grid grid-cols-1 gap-[10px] pt-[4px] sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]"
          >
            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="dfQ"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                Search make, model or keyword
              </label>
              <input
                id="dfQ"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="min-h-[46px] w-full rounded-[12px] border border-[#d7dee8] bg-white px-[12px] text-[15px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
              />
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="dfFu"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                Powertrain
              </label>
              <div className="relative">
                <select
                  id="dfFu"
                  value={powertrain}
                  onChange={(e) => setPowertrain(e.target.value)}
                  className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
                >
                  <option value="Any">Any</option>
                  <option value="Electric">Electric</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
              </div>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="dfMx"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                Max price
              </label>
              <div className="relative">
                <select
                  id="dfMx"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
                >
                  <option value="Any">Any</option>
                  <option value="15000">Up to £15,000</option>
                  <option value="20000">Up to £20,000</option>
                  <option value="30000">Up to £30,000</option>
                  <option value="40000">Up to £40,000</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
              </div>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="dfSo"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                Sort
              </label>
              <div className="relative">
                <select
                  id="dfSo"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
                >
                  <option value="recent">Recently added</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
              </div>
            </div>
          </form>

          <p id="dfN" className="pt-[4px] text-[16px] leading-[24.8px] text-[#172033]">
            <strong className="font-bold">
              {filteredVehicles.length} {filteredVehicles.length === 1 ? "result" : "results"}
            </strong>{" "}
            · inventory updated 5 Nov 2026, 08:00
          </p>

          <ul className="grid grid-cols-1 items-stretch gap-[14px] pt-[2px] sm:grid-cols-2 lg:grid-cols-3">
            {filteredVehicles.map((car) => (
              <li
                key={car.id}
                className="flex h-full flex-col overflow-hidden rounded-[16px] border border-[#d7dee8] bg-white"
              >
                <figure className="relative aspect-[399/250] w-full overflow-hidden bg-[#0f1a2e]">
                  <Image
                    src={car.image}
                    alt={car.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute top-[10px] left-[10px] rounded-[4px] border border-dashed border-[#c9a227] bg-[#fff3c4] px-[7px] pt-[1px] pb-[2px] text-[10.5px] font-extrabold leading-[16.27px] tracking-[0.525px] text-[#6a4a00] uppercase">
                    Example
                  </span>
                </figure>

                <div className="flex flex-1 flex-col gap-[8px] px-[16px] pt-[13px] pb-[14px]">
                  <h4 className="text-[15px] font-bold leading-[17.92px] tracking-[-0.32px] text-[#172033]">
                    {car.title}
                  </h4>
                  <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
                    {car.condition} · {car.mileage} · {car.powertrain} · {car.stock}
                  </p>

                  <p className="flex items-center gap-[5px] text-[16px] font-normal leading-[24.8px]">
                    <span
                      className={`size-[8px] rounded-[4px] ${
                        car.status === "Available" ? "bg-[#0f7b55]" : "bg-[#c98200]"
                      }`}
                    />
                    <span
                      className={
                        car.status === "Available" ? "text-[#0f7b55]" : "text-[#7a5200]"
                      }
                    >
                      {car.status}
                    </span>
                  </p>

                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[12.5px] font-bold leading-[19.38px] text-[#667085]">
                      Price
                    </span>
                    <span className="text-[19.6px] font-bold leading-[31px] text-[#172033]">
                      {car.priceFormatted}
                    </span>
                  </div>

                  <p className="pt-[6px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
                    {car.feeNote}
                  </p>

                  <div className="mt-auto pt-[2px]">
                    <button
                      type="button"
                      onClick={() => setAskedId(askedId === car.id ? null : car.id)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-full bg-[#0b1220] px-[14px] py-[7px] text-[14px] font-semibold leading-[21.7px] text-white transition-opacity hover:opacity-90"
                    >
                      Ask about this car
                    </button>
                    {askedId === car.id && (
                      <p className="mt-2 text-[12px] leading-[18px] text-[#4a5670]">
                        Preview only — no live dealer messaging is connected for {car.stock}.
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom 2 Equal-Height Cards */}
        <div className="grid grid-cols-1 items-stretch gap-[24px] pt-[2px] lg:grid-cols-2">
          <article className="flex h-full flex-col gap-[9.3px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
            <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
              Sponsored listings
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
              If this dealer pays for promotion elsewhere, those listings carry an{" "}
              <strong className="font-bold">Ad</strong> label. Paying doesn&apos;t make a dealer
              recommended or verified.{" "}
              <Link
                href="/sponsored-listing-standards"
                className="underline underline-offset-2 hover:text-[#172033]"
              >
                Sponsored Listing Standards
              </Link>
            </p>
          </article>

          <article className="flex h-full flex-col gap-[9.4px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
            <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
              Something wrong?
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
              Report a misleading listing or a fraud concern. Your identity isn&apos;t shown
              <br className="hidden sm:inline" /> to the dealer.
            </p>
            <Link
              href="/report-a-listing"
              className="mt-auto flex min-h-[38px] w-full items-center justify-center rounded-full border border-[#d7dee8] bg-white px-[14px] py-[7.3px] text-center text-[14px] font-semibold leading-[21.7px] text-[#172033] transition-colors hover:border-[#172033]"
            >
              Report an issue
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
