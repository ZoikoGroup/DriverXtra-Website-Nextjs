"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, ChevronDown, CircleDashed, LoaderCircle, LocateFixed, Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { milesBetween, requestApproximateLocation, type Coords } from "@/lib/geo";
import { useServiceType } from "./ServiceTypeContext";
import { exampleProviders, providerQuestions, serviceTypes, type ExampleProvider, type ServiceType } from "./data";

type LocationState = { status: "idle" | "asking" | "denied" } | { status: "ready"; coords: Coords };

const field =
  "h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-[13px] text-ink transition-colors placeholder:text-slate-400 hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none";

function ProviderCard({ p, miles, vehicle }: { p: ExampleProvider; miles?: number; vehicle: string }) {
  const [open, setOpen] = useState(false);
  const rows = [
    {
      label: "Business",
      value: p.verified ? (
        <span className="inline-flex items-center gap-1.5 text-emerald-700">
          <BadgeCheck className="h-3.5 w-3.5" /> Verified business details
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 text-slate-500">
          <CircleDashed className="h-3.5 w-3.5" /> Details not yet verified
        </span>
      ),
    },
    { label: "Price basis", value: p.priceBasis },
    { label: "Availability", value: p.availability },
  ];

  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-brand/60 hover:shadow-[0_16px_32px_-24px_rgba(15,23,42,0.4)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-[14px] font-bold text-ink">
            {p.name}
            <span className="rounded border border-dashed border-brand bg-brand-light px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-gold">EXAMPLE</span>
          </h3>
          <p className="mt-0.5 text-[12px] text-slate-500">
            {p.town}
            {miles !== undefined && ` (about ${Math.max(1, Math.round(miles))} mi)`} · {p.services.join(", ")}
            {p.ev && " · says it works on EVs"}
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-300 px-3.5 text-[12px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand"
        >
          View provider details
          <Plus className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
        </button>
      </div>
      <dl className="mt-3 grid gap-1.5 text-[13px]">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[90px_1fr] gap-3">
            <dt className="text-[11px] leading-5 text-slate-500">{r.label}</dt>
            <dd className="text-ink">{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className={`grid transition-[grid-template-rows] duration-400 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="mt-4 rounded-lg bg-slate-50 p-4 text-[12px] leading-relaxed text-slate-600">
            <p>This is an example listing. A real profile shows verified details, service area and terms.</p>
            <p className="mt-2 font-semibold text-ink">Questions to ask before booking{vehicle && ` for your ${vehicle}`}:</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4">
              {providerQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function ProviderFinder() {
  const { serviceType, setServiceType } = useServiceType();
  const [vehicle, setVehicle] = useState("");
  const [town, setTown] = useState("");
  const [evOnly, setEvOnly] = useState(false);
  const [location, setLocation] = useState<LocationState>({ status: "idle" });

  const requestLocation = async () => {
    setLocation({ status: "asking" });
    const coords = await requestApproximateLocation();
    setLocation(coords ? { status: "ready", coords } : { status: "denied" });
  };

  const results = useMemo(() => {
    const q = town.trim().toLowerCase();
    const list = exampleProviders
      .filter((p) => (serviceType === "Any" || p.services.includes(serviceType)) && (!evOnly || p.ev) && (!q || p.town.toLowerCase().includes(q)))
      .map((p) => ({ p, miles: location.status === "ready" ? milesBetween(location.coords, p) : undefined }));
    return location.status === "ready" ? list.sort((a, b) => a.miles! - b.miles!) : list;
  }, [serviceType, evOnly, town, location]);

  return (
    <>
      <Reveal delay={150}>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <label className="block">
              <span className="text-[12px] font-bold text-ink">Vehicle</span>
              <input value={vehicle} onChange={(e) => setVehicle(e.target.value)} placeholder="Optional — e.g. 2019 Nissan Leaf" className={`mt-1.5 ${field}`} />
            </label>
            <label className="block">
              <span className="text-[12px] font-bold text-ink">Town, city or area</span>
              <input value={town} onChange={(e) => setTown(e.target.value)} placeholder="e.g. Leeds" className={`mt-1.5 ${field}`} />
            </label>
            <div>
              <span className="text-[12px] font-bold text-ink">Or</span>
              <button
                type="button"
                onClick={requestLocation}
                disabled={location.status === "asking"}
                className="mt-1.5 inline-flex h-9 items-center gap-2 rounded-full border border-slate-300 px-4 text-[12px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand disabled:opacity-60"
              >
                {location.status === "asking" ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <LocateFixed className="h-3.5 w-3.5" />}
                {location.status === "ready" ? "Using approximate location" : "Use my approximate location"}
              </button>
            </div>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500 sm:text-right" aria-live="polite">
            {location.status === "denied" ? "Location wasn't shared — enter a town instead." : "Your browser will ask first."}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
            <label className="flex cursor-pointer items-center gap-2 text-[12px] text-ink">
              <input type="checkbox" checked={evOnly} onChange={(e) => setEvOnly(e.target.checked)} className="h-4 w-4 cursor-pointer accent-[#ffc20e]" />
              Says it works on EVs or hybrids
            </label>
            <label className="flex items-center gap-2 text-[12px] text-ink">
              Service type
              <span className="relative">
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as ServiceType | "Any")}
                  className={`${field} w-52 cursor-pointer appearance-none pr-8`}
                >
                  <option>Any</option>
                  {serviceTypes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </span>
            </label>
          </div>
        </div>
      </Reveal>

      <p className="mt-6 text-[13px] text-slate-600" aria-live="polite">
        <span className="font-bold text-ink">
          {results.length} example provider{results.length === 1 ? "" : "s"}
        </span>{" "}
        · not a complete list
      </p>
      {results.length > 0 ? (
        <ul className="mt-3 space-y-3">
          {results.map(({ p, miles }) => (
            <ProviderCard key={p.name} p={p} miles={miles} vehicle={vehicle.trim()} />
          ))}
        </ul>
      ) : (
        <p className="mt-3 rounded-xl border border-dashed border-slate-300 p-6 text-center text-[13px] text-slate-500">
          No example providers match. Try a different area, or clear a filter.
        </p>
      )}
    </>
  );
}
