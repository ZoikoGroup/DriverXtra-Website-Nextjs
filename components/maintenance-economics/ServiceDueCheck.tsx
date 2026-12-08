"use client";

import { useState, type FormEvent } from "react";
import { AlertTriangle, CalendarClock, CircleCheck, Clock } from "lucide-react";
import UnitField, { parse } from "@/components/charging-energy/UnitField";

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const DAY = 86_400_000;

type Status = "overdue" | "soon" | "ok";
type Result = {
  status: Status;
  schedule: string;
  unit: string;
  dueOdo: number;
  remaining: number;
  dueDate: Date;
  daysLeft: number;
  /** Estimated date the distance limit is reached, from the user's own driving since the last service. */
  distanceDate: Date | null;
  first: "distance" | "time";
};

const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const n = (v: number) => Math.round(v).toLocaleString("en-GB");

/** Checks both service limits — distance and time — and says which comes first. Nothing is saved. */
export default function ServiceDueCheck() {
  const [units, setUnits] = useState<"mi" | "km">("mi");
  const [schedule, setSchedule] = useState<"normal" | "severe">("normal");
  const [every, setEvery] = useState("12000");
  const [months, setMonths] = useState("12");
  const [lastDate, setLastDate] = useState("");
  const [odoLast, setOdoLast] = useState("");
  const [odoNow, setOdoNow] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    const ev = parse(every);
    const mo = parse(months);
    const ol = parse(odoLast);
    const on = parse(odoNow);
    if (ev === null || !Number.isFinite(ev) || ev <= 0) errs.every = "Enter the distance interval.";
    if (mo === null || !Number.isFinite(mo) || mo <= 0 || mo > 60 || !Number.isInteger(mo)) errs.months = "Enter whole months, 1–60.";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const last = lastDate ? new Date(`${lastDate}T00:00:00`) : null;
    if (!last || Number.isNaN(last.getTime())) errs.lastDate = "Choose the date of the last service.";
    else if (last > today) errs.lastDate = "That date is in the future.";
    if (ol === null || !Number.isFinite(ol) || ol < 0) errs.odoLast = "Enter the reading.";
    if (on === null || !Number.isFinite(on) || on < 0) errs.odoNow = "Enter the reading.";
    else if (ol !== null && Number.isFinite(ol) && on < ol) errs.odoNow = "Can't be lower than at the last service.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      setResult(null);
      return;
    }

    const dueOdo = ol! + ev!;
    const remaining = dueOdo - on!;
    const dueDate = new Date(last!);
    dueDate.setMonth(dueDate.getMonth() + mo!);
    const daysLeft = Math.round((dueDate.getTime() - today.getTime()) / DAY);

    const daysSince = Math.max(1, Math.round((today.getTime() - last!.getTime()) / DAY));
    const perDay = (on! - ol!) / daysSince;
    const distanceDate = remaining > 0 && perDay > 0 ? new Date(today.getTime() + Math.round(remaining / perDay) * DAY) : remaining <= 0 ? today : null;

    const first: "distance" | "time" = remaining <= 0 ? "distance" : daysLeft <= 0 ? "time" : distanceDate && distanceDate < dueDate ? "distance" : "time";
    const soonDistance = units === "mi" ? 1000 : 1500;
    const status: Status = remaining <= 0 || daysLeft <= 0 ? "overdue" : remaining <= soonDistance || daysLeft <= 30 || (distanceDate && (distanceDate.getTime() - today.getTime()) / DAY <= 30) ? "soon" : "ok";

    setResult({ status, schedule: schedule === "normal" ? "Normal use" : "Severe use", unit: units, dueOdo, remaining, dueDate, daysLeft, distanceDate, first });
  };

  const tone = {
    overdue: { box: "border-red-200 bg-red-50", text: "text-red-800", icon: AlertTriangle, title: "Overdue" },
    soon: { box: "border-amber-200 bg-amber-50", text: "text-amber-900", icon: Clock, title: "Due soon" },
    ok: { box: "border-emerald-200 bg-emerald-50", text: "text-emerald-900", icon: CircleCheck, title: "Not due yet" },
  } as const;

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
      <div className="max-w-[160px]">
        <label htmlFor="sd-units" className="block text-[12px] font-semibold text-ink">
          Units
        </label>
        <select id="sd-units" value={units} onChange={(e) => setUnits(e.target.value as "mi" | "km")} className={`${field} mt-1.5`}>
          <option value="mi">Miles</option>
          <option value="km">Kilometres</option>
        </select>
      </div>

      <fieldset className="mt-4">
        <legend className="text-[12px] font-semibold text-ink">Which schedule applies?</legend>
        <div className="mt-2 space-y-2 text-[13px] text-ink">
          {[
            { id: "normal", label: "Normal use" },
            { id: "severe", label: "Severe use — my handbook's conditions apply (e.g. mostly short trips, towing)" },
          ].map((o) => (
            <label key={o.id} className="group flex cursor-pointer items-start gap-2">
              <input
                type="radio"
                name="sd-schedule"
                value={o.id}
                checked={schedule === o.id}
                onChange={() => setSchedule(o.id as "normal" | "severe")}
                className="mt-0.5 h-4 w-4 accent-[#0b1220]"
              />
              <span className="transition-colors group-hover:text-ink">{o.label}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-[13px] text-slate-600">Enter the matching interval from your handbook. We don&apos;t decide this for you.</p>
      </fieldset>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <UnitField id="sd-every" label="Service every" unit={units} value={every} onChange={setEvery} error={errors.every} />
        <UnitField id="sd-months" label="or every" unit="months" value={months} onChange={setMonths} error={errors.months} />
        <div>
          <label htmlFor="sd-last" className="block text-[12px] font-semibold text-ink">
            Last service date
          </label>
          <input
            id="sd-last"
            type="date"
            value={lastDate}
            onChange={(e) => setLastDate(e.target.value)}
            aria-invalid={!!errors.lastDate}
            aria-describedby={errors.lastDate ? "sd-last-err" : undefined}
            className={`${field} mt-1.5 ${errors.lastDate ? "border-red-400" : ""}`}
          />
          {errors.lastDate && (
            <p id="sd-last-err" className="mt-1 text-[11px] font-medium text-red-600">
              {errors.lastDate}
            </p>
          )}
        </div>
        <UnitField id="sd-odolast" label="Odometer at last service" unit={units} value={odoLast} onChange={setOdoLast} error={errors.odoLast} />
        <UnitField id="sd-odonow" label="Odometer now" unit={units} value={odoNow} onChange={setOdoNow} error={errors.odoNow} />
      </div>

      <button type="submit" className="btn-shine mt-5 h-11 w-full rounded-full bg-navy text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
        Check
      </button>

      <div aria-live="polite">
        {result &&
          (() => {
            const t = tone[result.status];
            const Icon = t.icon;
            const u = result.unit;
            return (
              <div key={`${result.dueOdo}-${result.dueDate.getTime()}`} className={`animate-pop mt-4 rounded-xl border p-4 ${t.box}`}>
                <p className={`flex items-center gap-2 text-[15px] font-bold ${t.text}`}>
                  <Icon className="h-5 w-5" aria-hidden /> {t.title}
                  <span className="text-[12px] font-medium opacity-80">· {result.schedule} schedule</span>
                </p>
                <ul className="mt-2 space-y-1 text-[13px] text-ink">
                  <li>
                    <span className="font-semibold">Distance:</span> due at {n(result.dueOdo)} {u} —{" "}
                    {result.remaining > 0 ? `${n(result.remaining)} ${u} to go` : `${n(-result.remaining)} ${u} past the limit`}
                  </li>
                  <li>
                    <span className="font-semibold">Time:</span> due by {fmtDate(result.dueDate)} —{" "}
                    {result.daysLeft > 0 ? `${result.daysLeft} day${result.daysLeft === 1 ? "" : "s"} to go` : result.daysLeft === 0 ? "today" : `${-result.daysLeft} days ago`}
                  </li>
                  <li className="flex items-start gap-1.5 pt-1 font-semibold">
                    <CalendarClock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    {result.status === "overdue"
                      ? `The ${result.first} limit has been reached — book a service.`
                      : result.first === "distance" && result.distanceDate
                        ? `The distance limit is likely to come first — around ${fmtDate(result.distanceDate)} at your recent driving.`
                        : "The time limit is likely to come first."}
                  </li>
                </ul>
                <p className="mt-2 text-[11px] text-slate-600">Based only on the interval you entered and your driving since the last service. Not a service booking.</p>
              </div>
            );
          })()}
      </div>
    </form>
  );
}
