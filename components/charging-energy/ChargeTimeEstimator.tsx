"use client";

import { useState, type FormEvent } from "react";
import { Clock, Info } from "lucide-react";
import UnitField, { parse } from "./UnitField";
import { kwh } from "./data";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** Typical AC losses; used only to turn battery energy into energy drawn through the charger. */
const AC_EFFICIENCY = 0.9;

type Result = { kind: "ac"; energy: number; grid: number; power: number; hours: number; limitedBy: "charger" | "car" } | { kind: "dc" };

const duration = (h: number) => {
  const total = Math.round(h * 60);
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return hh === 0 ? `${mm} min` : `${hh} h ${mm.toString().padStart(2, "0")} min`;
};

/** AC charge-time estimate. DC rapid charging is explained rather than estimated. */
export default function ChargeTimeEstimator() {
  const [battery, setBattery] = useState("58");
  const [start, setStart] = useState("20");
  const [end, setEnd] = useState("80");
  const [type, setType] = useState<"ac" | "dc">("ac");
  const [power, setPower] = useState("7");
  const [carMax, setCarMax] = useState("11");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (type === "dc") {
      setErrors({});
      setResult({ kind: "dc" });
      return;
    }
    const errs: Record<string, string> = {};
    const b = parse(battery);
    const s = parse(start);
    const en = parse(end);
    const p = parse(power);
    const c = parse(carMax);
    if (b === null || !Number.isFinite(b) || b <= 0 || b > 250) errs.battery = "Enter the usable battery size in kWh.";
    if (s === null || !Number.isFinite(s) || s < 0 || s > 100) errs.start = "Enter 0–100%.";
    if (en === null || !Number.isFinite(en) || en <= 0 || en > 100) errs.end = "Enter 1–100%.";
    else if (s !== null && Number.isFinite(s) && en <= s) errs.end = "Must be higher than the start charge.";
    if (p === null || !Number.isFinite(p) || p <= 0 || p > 22) errs.power = "AC chargers are up to 22 kW.";
    if (c === null || !Number.isFinite(c) || c <= 0 || c > 22) errs.carMax = "Usually 7 or 11 kW (up to 22).";
    setErrors(errs);
    if (Object.keys(errs).length) {
      setResult(null);
      return;
    }
    const energy = (b! * (en! - s!)) / 100;
    const grid = energy / AC_EFFICIENCY;
    const effective = Math.min(p!, c!);
    setResult({ kind: "ac", energy, grid, power: effective, hours: grid / effective, limitedBy: c! < p! ? "car" : "charger" });
  };

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
      <div className="grid gap-3 sm:grid-cols-3">
        <UnitField id="ct-battery" label="Usable battery size" unit="kWh" value={battery} onChange={setBattery} error={errors.battery} />
        <UnitField id="ct-start" label="Start charge" unit="%" value={start} onChange={setStart} error={errors.start} />
        <UnitField id="ct-end" label="End charge" unit="%" value={end} onChange={setEnd} error={errors.end} />
        <div>
          <label htmlFor="ct-type" className="block text-[12px] font-semibold text-ink">
            Charger type
          </label>
          <select
            id="ct-type"
            value={type}
            onChange={(e) => {
              setType(e.target.value as "ac" | "dc");
              setResult(null);
            }}
            className={`${field} mt-1.5`}
          >
            <option value="ac">AC (home or destination)</option>
            <option value="dc">DC rapid</option>
          </select>
        </div>
        {type === "ac" && (
          <>
            <UnitField id="ct-power" label="Charger power" unit="kW" value={power} onChange={setPower} error={errors.power} />
            <UnitField id="ct-carmax" label="Car's max AC charging rate" unit="kW" value={carMax} onChange={setCarMax} error={errors.carMax} hint="In the car's specs, often 7 or 11 kW." />
          </>
        )}
      </div>
      <button type="submit" className="btn-shine mt-4 h-11 w-full rounded-full bg-navy text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
        Estimate
      </button>

      <div aria-live="polite">
        {result?.kind === "ac" && (
          <div key={result.hours} className="animate-pop mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-[12px] font-semibold text-slate-500">
              <Clock className="h-4 w-4" aria-hidden /> Estimated time
            </p>
            <p className="mt-1 text-2xl font-extrabold text-ink">About {duration(result.hours)}</p>
            <ul className="mt-2 space-y-0.5 text-[12px] text-slate-600">
              <li>
                {kwh(result.energy)} into the battery · {kwh(result.grid)} from the charger (about {Math.round(AC_EFFICIENCY * 100)}% efficiency)
              </li>
              <li>
                At {result.power} kW — limited by {result.limitedBy === "car" ? "your car's onboard charger" : "the charger"}
              </li>
              <li>A best case at full power. Cold weather, a shared supply or the car's settings can make it longer.</li>
            </ul>
          </div>
        )}
        {result?.kind === "dc" && (
          <div className="animate-pop mt-4 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[13px] text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>
              <span className="font-semibold">No rapid-charging time.</span> DC charging slows as the battery fills and in the cold, following a curve that&apos;s
              different for every car. Without that curve, a single number would be misleading — check your car maker&apos;s figures.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
