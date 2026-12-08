"use client";

import { useState, type FormEvent } from "react";
import { RotateCcw, Zap } from "lucide-react";
import UnitField, { parse } from "./UnitField";
import { gbp, kwh } from "./data";

type Result = {
  battery: number;
  grid: number;
  homeGrid: number;
  publicGrid: number;
  homeRate: number;
  homeCost: number;
  publicEnergyCost: number;
  fees: number;
  parking: number;
  total: number;
  perMile: number;
  assumptions: string[];
};

const groupTitle = "text-[12px] font-bold text-ink";

/** Monthly charging cost from the user's own mileage and prices. Runs in the browser; nothing is saved. */
export default function ChargingCostCalculator() {
  const [miles, setMiles] = useState("800");
  const [eff, setEff] = useState("3.5");
  const [chargeEff, setChargeEff] = useState("90");
  const [homeShare, setHomeShare] = useState(80);
  const [unit, setUnit] = useState("");
  const [offPeak, setOffPeak] = useState("");
  const [offShare, setOffShare] = useState("70");
  const [publicPrice, setPublicPrice] = useState("");
  const [fees, setFees] = useState("");
  const [parking, setParking] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    const need = (key: string, v: number | null, msg: string, min = 0, max = Infinity) => {
      if (v === null || !Number.isFinite(v) || v <= min || v > max) errs[key] = msg;
      return v ?? 0;
    };
    const optional = (key: string, v: number | null, msg: string, max = Infinity) => {
      if (v !== null && (!Number.isFinite(v) || v < 0 || v > max)) errs[key] = msg;
      return v !== null && Number.isFinite(v) ? v : 0;
    };

    const m = need("miles", parse(miles), "Enter miles per month.", 0, 20000);
    const e1 = need("eff", parse(eff), "Enter miles per kWh, e.g. 3.5.", 0, 10);
    const ce = need("chargeEff", parse(chargeEff), "Enter a percentage between 50 and 100.", 49.99, 100);
    const home = homeShare / 100;
    const u = home > 0 ? need("unit", parse(unit), "Enter your unit rate in pence per kWh.", 0, 200) : 0;
    const op = home > 0 ? optional("offPeak", parse(offPeak), "Enter a rate in pence per kWh, or leave it blank.", 200) : 0;
    const os = op > 0 ? need("offShare", parse(offShare), "Enter a percentage from 1 to 100.", 0, 100) : 0;
    const pp = home < 1 ? need("publicPrice", parse(publicPrice), "Enter the price per kWh shown at the charger.", 0, 300) : 0;
    const f = home < 1 ? optional("fees", parse(fees), "Enter an amount in pounds, or leave it blank.") : 0;
    const pk = home < 1 ? optional("parking", parse(parking), "Enter an amount in pounds, or leave it blank.") : 0;

    setErrors(errs);
    if (Object.keys(errs).length) {
      setResult(null);
      return;
    }

    const battery = m / e1;
    const grid = battery / (ce / 100);
    const homeGrid = grid * home;
    const publicGrid = grid - homeGrid;
    const homeRate = op > 0 ? (os / 100) * op + (1 - os / 100) * u : u;
    const homeCost = (homeGrid * homeRate) / 100;
    const publicEnergyCost = (publicGrid * pp) / 100;
    const total = homeCost + publicEnergyCost + f + pk;

    const assumptions = [
      `${m.toLocaleString("en-GB")} miles a month at ${e1} mi/kWh`,
      `${ce}% charging efficiency, applied to all charging`,
      `${homeShare}% charged at home, ${100 - homeShare}% public`,
      ...(home > 0 ? [op > 0 ? `Home: ${os}% off-peak at ${op}p, the rest at ${u}p per kWh` : `Home: ${u}p per kWh`] : []),
      ...(home < 1 ? [`Public: ${pp}p per kWh${f ? `, ${gbp(f)} fees` : ""}${pk ? `, ${gbp(pk)} parking` : ""} a month`] : []),
      "Standing charges not included",
    ];

    setResult({ battery, grid, homeGrid, publicGrid, homeRate, homeCost, publicEnergyCost, fees: f, parking: pk, total, perMile: (total / m) * 100, assumptions });
  };

  const reset = () => {
    setMiles("800");
    setEff("3.5");
    setChargeEff("90");
    setHomeShare(80);
    setUnit("");
    setOffPeak("");
    setOffShare("70");
    setPublicPrice("");
    setFees("");
    setParking("");
    setErrors({});
    setResult(null);
  };

  const home = homeShare > 0;
  const pub = homeShare < 100;

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <form onSubmit={submit} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
        <fieldset>
          <legend className={groupTitle}>Your driving</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            <UnitField id="cc-miles" label="Miles per month" unit="mi" value={miles} onChange={setMiles} error={errors.miles} />
            <UnitField id="cc-eff" label="Car efficiency" unit="mi/kWh" value={eff} onChange={setEff} error={errors.eff} hint="From the car's real-world figures, not the brochure." />
            <UnitField
              id="cc-chargeEff"
              label="Charging efficiency"
              unit="%"
              value={chargeEff}
              onChange={setChargeEff}
              error={errors.chargeEff}
              hint="Energy reaching the battery. 85–95% is typical for home AC charging."
            />
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className={groupTitle}>Where you charge</legend>
          <label htmlFor="cc-share" className="mt-2 block text-[12px] font-semibold text-ink">
            Share charged at home
          </label>
          <div className="relative mt-1.5">
            <input
              id="cc-share"
              type="range"
              min={0}
              max={100}
              step={5}
              value={homeShare}
              onChange={(e) => setHomeShare(Number(e.target.value))}
              aria-valuetext={`${homeShare}% home, ${100 - homeShare}% public`}
              className="h-6 w-full cursor-pointer accent-[#ffc20e]"
            />
            <p className="mt-0.5 text-right text-[11px] text-slate-500">
              {homeShare}% home · {100 - homeShare}% public
            </p>
          </div>
        </fieldset>

        <fieldset className={`mt-4 transition-opacity duration-300 ${home ? "" : "opacity-50"}`} disabled={!home}>
          <legend className={groupTitle}>Home prices (your tariff)</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            <UnitField id="cc-unit" label="Unit rate" unit="p/kWh" value={unit} onChange={setUnit} error={errors.unit} hint="Off your bill." />
            <UnitField id="cc-offpeak" label="Off-peak rate (optional)" unit="p/kWh" value={offPeak} onChange={setOffPeak} error={errors.offPeak} />
            <UnitField id="cc-offshare" label="Charging off-peak" unit="%" value={offShare} onChange={setOffShare} error={errors.offShare} />
          </div>
          <p className="mt-2 text-[12px] text-slate-600">Standing charges aren&apos;t added — you pay them anyway.</p>
        </fieldset>

        <fieldset className={`mt-4 transition-opacity duration-300 ${pub ? "" : "opacity-50"}`} disabled={!pub}>
          <legend className={groupTitle}>Public prices (as shown at the charger)</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            <UnitField id="cc-public" label="Price per kWh" unit="p/kWh" value={publicPrice} onChange={setPublicPrice} error={errors.publicPrice} />
            <UnitField
              id="cc-fees"
              label="Fees per month (optional)"
              unit="£"
              prefix
              value={fees}
              onChange={setFees}
              error={errors.fees}
              hint="Subscription, connection or idle fees — listed separately."
            />
            <UnitField id="cc-parking" label="Parking per month (optional)" unit="£" prefix value={parking} onChange={setParking} error={errors.parking} />
          </div>
        </fieldset>

        <button
          type="submit"
          className="btn-shine mt-5 h-11 w-full rounded-full bg-brand text-[14px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(255,194,14,0.7)]"
        >
          Calculate
        </button>
      </form>

      <div aria-live="polite" className="lg:sticky lg:top-28">
        {result ? (
          <div key={result.total} className="animate-pop rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-slate-500">
                  Estimated monthly charging cost
                  <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">
                    Your assumptions
                  </span>
                </p>
                <p className="mt-1 text-3xl font-extrabold text-ink">{gbp(result.total)}</p>
                <p className="mt-1 text-[13px] text-slate-600">
                  About {result.perMile.toFixed(1)}p a mile · {gbp(result.total * 12)} a year at this rate
                </p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition-colors hover:border-ink hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
              </button>
            </div>

            <table className="mt-4 w-full text-left text-[13px]">
              <caption className="sr-only">Monthly breakdown</caption>
              <tbody>
                {[
                  ["Battery energy used", kwh(result.battery)],
                  ["Grid energy (incl. losses)", kwh(result.grid)],
                  ...(result.homeGrid > 0 ? [[`Home — ${kwh(result.homeGrid)} at ${result.homeRate.toFixed(1)}p`, gbp(result.homeCost)]] : []),
                  ...(result.publicGrid > 0 ? [[`Public — ${kwh(result.publicGrid)}`, gbp(result.publicEnergyCost)]] : []),
                  ...(result.fees > 0 ? [["Public fees", gbp(result.fees)]] : []),
                  ...(result.parking > 0 ? [["Parking", gbp(result.parking)]] : []),
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-slate-100 transition-colors hover:bg-slate-50">
                    <th scope="row" className="py-2 pr-3 font-normal text-slate-600">
                      {k}
                    </th>
                    <td className="py-2 text-right font-semibold text-ink">{v}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-2 pr-3 font-bold text-ink">
                    Total a month
                  </th>
                  <td className="py-2 text-right font-extrabold text-ink">{gbp(result.total)}</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-4 rounded-lg bg-slate-50 p-3">
              <p className="text-[12px] font-semibold text-ink">Based on your assumptions</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12px] text-slate-600">
                {result.assumptions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[120px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-[13px] text-slate-500 transition-colors hover:border-slate-400">
            <Zap className="h-5 w-5 text-slate-400" aria-hidden />
            <p className="mt-2">Enter your unit rate and public price to see a monthly estimate.</p>
          </div>
        )}
      </div>
    </div>
  );
}
