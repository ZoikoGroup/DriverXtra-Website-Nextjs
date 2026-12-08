"use client";

import { useState, type FormEvent } from "react";
import { CircleAlert, RotateCcw } from "lucide-react";
import UnitField, { parse } from "@/components/charging-energy/UnitField";
import { gbp } from "./data";

type Line = { label: string; perYear: number | null; detail: string; missing?: string };
type Result = { lines: Line[]; planned: number; years: number; distance: number; missing: string[]; repair: [number, number] | null };

const groupTitle = "text-[12px] font-bold text-ink";

/** Yearly maintenance budget from the user's own quotes. Blank costs are reported as missing, never as zero. */
export default function MaintenanceBudget() {
  const [distance, setDistance] = useState("10000");
  const [years, setYears] = useState("3");
  const [hours, setHours] = useState("1.5");
  const [rate, setRate] = useState("");
  const [parts, setParts] = useState("");
  const [services, setServices] = useState("1");
  const [tyres, setTyres] = useState("");
  const [tyreLife, setTyreLife] = useState("25000");
  const [brakes, setBrakes] = useState("");
  const [brakeLife, setBrakeLife] = useState("30000");
  const [low, setLow] = useState("");
  const [high, setHigh] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    /** Required positive number. */
    const req = (k: string, s: string, msg: string, max = Infinity) => {
      const v = parse(s);
      if (v === null || !Number.isFinite(v) || v <= 0 || v > max) errs[k] = msg;
      return v ?? 0;
    };
    /** Optional cost: blank → null (unknown, not zero). */
    const opt = (k: string, s: string) => {
      const v = parse(s);
      if (v === null) return null;
      if (!Number.isFinite(v) || v < 0) errs[k] = "Enter an amount in pounds, or leave it blank.";
      return v;
    };

    const d = req("distance", distance, "Enter your distance per year.", 200000);
    const y = req("years", years, "Enter 1–10 years.", 10);
    const h = req("hours", hours, "Enter labour hours.", 40);
    const s = req("services", services, "Enter services per year.", 12);
    const tl = req("tyreLife", tyreLife, "Enter tyre life in miles.");
    const bl = req("brakeLife", brakeLife, "Enter brake life in miles.");
    const r = opt("rate", rate);
    const p = opt("parts", parts);
    const t = opt("tyres", tyres);
    const b = opt("brakes", brakes);
    const lo = opt("low", low);
    const hi = opt("high", high);
    if ((lo === null) !== (hi === null)) errs[lo === null ? "low" : "high"] = "Enter both ends of the range, or neither.";
    else if (lo !== null && hi !== null && lo > hi) errs.high = "Must be at least the low figure.";

    setErrors(errs);
    if (Object.keys(errs).length) {
      setResult(null);
      return;
    }

    const missing: string[] = [];
    if (r === null) missing.push("labour rate");
    if (p === null) missing.push("parts and fluids");
    if (t === null) missing.push("tyres");
    if (b === null) missing.push("brakes");

    const lines: Line[] = [
      {
        label: "Scheduled service",
        perYear: r !== null && p !== null ? s * (h * r + p) : null,
        detail: `${s} a year · ${h} h labour${r !== null ? ` at ${gbp(r)}/h` : ""}${p !== null ? ` + ${gbp(p)} parts` : ""}`,
        missing: r === null || p === null ? [r === null && "labour rate", p === null && "parts"].filter(Boolean).join(" and ") : undefined,
      },
      {
        label: "Tyres",
        perYear: t !== null ? (t * d) / tl : null,
        detail: `A set every ${tl.toLocaleString("en-GB")} mi`,
        missing: t === null ? "tyre price" : undefined,
      },
      {
        label: "Brake pads and discs",
        perYear: b !== null ? (b * d) / bl : null,
        detail: `Front axle every ${bl.toLocaleString("en-GB")} mi`,
        missing: b === null ? "brake price" : undefined,
      },
    ];
    const planned = lines.reduce((sum, l) => sum + (l.perYear ?? 0), 0);
    setResult({ lines, planned, years: y, distance: d, missing, repair: lo !== null && hi !== null ? [lo, hi] : null });
  };

  const reset = () => {
    setDistance("10000");
    setYears("3");
    setHours("1.5");
    setRate("");
    setParts("");
    setServices("1");
    setTyres("");
    setTyreLife("25000");
    setBrakes("");
    setBrakeLife("30000");
    setLow("");
    setHigh("");
    setErrors({});
    setResult(null);
  };

  const incomplete = result && result.missing.length > 0;
  const allMissing = result && result.lines.every((l) => l.perYear === null);

  return (
    <form onSubmit={submit} noValidate className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
      <fieldset>
        <legend className={groupTitle}>Your driving</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <UnitField id="mb-distance" label="Distance per year" unit="mi" value={distance} onChange={setDistance} error={errors.distance} />
          <UnitField id="mb-years" label="Plan over" unit="years" value={years} onChange={setYears} error={errors.years} />
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className={groupTitle}>Scheduled service</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <UnitField id="mb-hours" label="Labour hours per service" unit="h" value={hours} onChange={setHours} error={errors.hours} />
          <UnitField id="mb-rate" label="Labour rate" before="£" unit="per hour" value={rate} onChange={setRate} error={errors.rate} />
          <UnitField id="mb-parts" label="Parts and fluids per service" unit="£" prefix value={parts} onChange={setParts} error={errors.parts} hint="Oil, filters and so on." />
          <UnitField id="mb-services" label="Services per year" unit="" value={services} onChange={setServices} error={errors.services} hint="From the due check or your handbook." />
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className={groupTitle}>Wear items</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <UnitField id="mb-tyres" label="Set of 4 tyres, fitted" unit="£" prefix value={tyres} onChange={setTyres} error={errors.tyres} />
          <UnitField id="mb-tyrelife" label="Tyre life" unit="mi" value={tyreLife} onChange={setTyreLife} error={errors.tyreLife} />
          <UnitField id="mb-brakes" label="Brake pads and discs, fitted" unit="£" prefix value={brakes} onChange={setBrakes} error={errors.brakes} hint="Front axle." />
          <UnitField id="mb-brakelife" label="Brake life" unit="mi" value={brakeLife} onChange={setBrakeLife} error={errors.brakeLife} />
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className={groupTitle}>Repair allowance (optional)</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <UnitField id="mb-low" label="Low" before="£" unit="per year" value={low} onChange={setLow} error={errors.low} />
          <UnitField id="mb-high" label="High" before="£" unit="per year" value={high} onChange={setHigh} error={errors.high} hint="Shown as a range — not added to the planned total." />
        </div>
      </fieldset>

      <button
        type="submit"
        className="btn-shine mt-5 h-11 w-full rounded-full bg-brand text-[14px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(255,194,14,0.7)]"
      >
        Calculate
      </button>

      <div aria-live="polite">
        {result && (
          <div key={`${result.planned}-${result.missing.join()}-${result.years}`} className="animate-pop mt-5 grid gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-slate-500">
                Planned maintenance
                {incomplete && <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Incomplete</span>}
              </p>
              {allMissing ? (
                <p className="mt-1 text-[15px] font-bold text-slate-500">No costs entered yet</p>
              ) : (
                <>
                  <p className="mt-1 text-3xl font-extrabold text-ink">
                    {incomplete && <span className="text-[15px] font-semibold text-slate-500">at least </span>}
                    {gbp(result.planned)}
                    <span className="text-[15px] font-semibold text-slate-500"> a year</span>
                  </p>
                  <p className="mt-1 text-[13px] text-slate-600">
                    {incomplete ? "At least " : ""}
                    {gbp(result.planned * result.years)} over {result.years} year{result.years === 1 ? "" : "s"} · {((result.planned / result.distance) * 100).toFixed(1)}p a mile
                  </p>
                </>
              )}
              {incomplete && (
                <p className="mt-3 flex items-start gap-1.5 text-[12px] text-amber-900">
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  Not counted: {result.missing.join(", ")}. Blank costs aren&apos;t treated as zero.
                </p>
              )}
              {result.repair && (
                <div className="mt-3 rounded-lg border border-dashed border-slate-300 bg-white p-3">
                  <p className="text-[12px] font-semibold text-slate-500">Repair allowance — separate</p>
                  <p className="mt-0.5 text-[15px] font-bold text-ink">
                    {gbp(result.repair[0])}–{gbp(result.repair[1])} a year
                  </p>
                  <p className="text-[11px] text-slate-500">Not added to the planned total.</p>
                </div>
              )}
              <button
                type="button"
                onClick={reset}
                className="mt-3 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition-colors hover:border-ink hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
              </button>
            </div>
            <table className="w-full self-start text-left text-[13px]">
              <caption className="sr-only">Yearly breakdown</caption>
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th scope="col" className="py-2 pr-3 font-semibold">
                    Cost
                  </th>
                  <th scope="col" className="py-2 pr-3 text-right font-semibold">
                    Per year
                  </th>
                  <th scope="col" className="py-2 text-right font-semibold">
                    Over {result.years} yr
                  </th>
                </tr>
              </thead>
              <tbody>
                {result.lines.map((l) => (
                  <tr key={l.label} className="border-b border-slate-200 transition-colors hover:bg-white">
                    <th scope="row" className="py-2 pr-3 font-normal">
                      <span className="block font-semibold text-ink">{l.label}</span>
                      <span className="block text-[11px] text-slate-500">{l.detail}</span>
                    </th>
                    {l.perYear === null ? (
                      <td colSpan={2} className="py-2 text-right text-[12px] text-amber-800">
                        Not counted — {l.missing} blank
                      </td>
                    ) : (
                      <>
                        <td className="py-2 pr-3 text-right font-semibold text-ink">{gbp(l.perYear)}</td>
                        <td className="py-2 text-right text-ink">{gbp(l.perYear * result.years)}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </form>
  );
}
