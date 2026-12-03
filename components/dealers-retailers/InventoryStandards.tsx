"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { inventoryTypes, listingFields, type InventoryType } from "./data";

/** New/Used toggle with the fields every listing of that type needs. */
export default function InventoryStandards() {
  const [type, setType] = useState<InventoryType>("Used");

  return (
    <>
      <Reveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p id="inventory-type" className="text-[12px] font-semibold text-ink">
            Inventory type
          </p>
          <div role="radiogroup" aria-labelledby="inventory-type" className="mt-2 inline-flex gap-1 rounded-full bg-slate-100 p-1">
            {inventoryTypes.map((t) => {
              const active = type === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setType(t)}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-all duration-300 ${
                    active ? "bg-navy text-white shadow" : "text-ink hover:bg-white"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-[13px]">
            <caption className="sr-only">Fields required for {type.toLowerCase()} vehicle listings</caption>
            <thead>
              <tr className="border-b border-slate-200 text-[12px] text-slate-500">
                <th scope="col" className="w-1/2 py-2.5 pr-4 font-semibold">
                  Item
                </th>
                <th scope="col" className="py-2.5 font-semibold">
                  {type}
                </th>
              </tr>
            </thead>
            <tbody key={type} className="animate-fade-up">
              {listingFields[type].map(([item, detail]) => (
                <tr key={item} className="border-b border-slate-100 transition-colors hover:bg-white">
                  <th scope="row" className="py-3 pr-4 font-medium text-slate-600">
                    {item}
                  </th>
                  <td className="py-3 text-slate-600">{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </>
  );
}
