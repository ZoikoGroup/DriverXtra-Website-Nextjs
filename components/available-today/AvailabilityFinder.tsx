"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronDown, LoaderCircle, MapPin, RefreshCw } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { milesBetween, requestApproximateLocation, type Coords } from "@/lib/geo";
import StatusLabel from "./StatusLabel";
import {
  exampleProviders,
  services,
  sortOptions,
  timesOfDay,
  type ExampleProvider,
  type Service,
  type SortOption,
  type StatusId,
  type TimeOfDay,
} from "./data";

type LocationState = { status: "idle" | "asking" | "denied" } | { status: "ready"; coords: Coords };

const field =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[13px] text-ink transition-colors placeholder:text-slate-400 hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none";
const pill =
  "inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 text-[12px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand disabled:opacity-60";

const hourOf = (slot: string) => Number(slot.slice(0, 2));
const inTimeOfDay = (slot: string, t: TimeOfDay) =>
  t === "any" || (t === "morning" && hourOf(slot) < 12) || (t === "afternoon" && hourOf(slot) >= 12 && hourOf(slot) < 17) || (t === "evening" && hourOf(slot) >= 17);

const checkedText = (mins: number) => (mins < 1 ? "checked just now" : mins < 60 ? `checked ${mins} min ago` : `checked ${Math.round(mins / 60)} h ago`);

function Select<T extends string>({ value, onChange, children, label }: { value: T; onChange: (v: T) => void; children: ReactNode; label?: string }) {
  return (
    <span className="relative block">
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value as T)} className={`${field} cursor-pointer appearance-none pr-9`}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
    </span>
  );
}

type CardProps = {
  p: ExampleProvider;
  slots: string[];
  miles?: number;
  onFindAnother: () => void;
};

function ProviderCard({ p, slots, miles, onFindAnother }: CardProps) {
  // Rechecking updates this card's own copy of the example's status.
  const [status, setStatus] = useState<StatusId>(p.status);
  const [checkedMins, setCheckedMins] = useState(p.checkedMinsAgo);
  const [rechecking, setRechecking] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [requesting, setRequesting] = useState(false);
  const [sent, setSent] = useState(false);

  const recheck = () => {
    setRechecking(true);
    window.setTimeout(() => {
      setStatus("request");
      setCheckedMins(0);
      setRechecking(false);
    }, 900);
  };

  const pick = (slot: string) => {
    setSent(false);
    setPicked(picked === slot ? null : slot);
  };

  const panelOpen = picked !== null || requesting;
  const action =
    status === "open" || status === "request" ? (
      <button type="button" aria-expanded={requesting} onClick={() => { setSent(false); setRequesting((r) => !r); }} className={pill}>
        Request a time
      </button>
    ) : status === "stale" ? (
      <button type="button" onClick={recheck} disabled={rechecking} className={pill}>
        <RefreshCw className={`h-3.5 w-3.5 ${rechecking ? "animate-spin" : ""}`} />
        {rechecking ? "Rechecking…" : "Recheck availability"}
      </button>
    ) : status === "none" ? (
      <button type="button" onClick={onFindAnother} className={pill}>
        Find another provider
      </button>
    ) : null;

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
            {miles !== undefined && ` (about ${Math.max(1, Math.round(miles))} mi)`} · {p.service}
          </p>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[13px]" aria-live="polite">
            <StatusLabel status={status} />
            <span className="text-[11px] text-slate-500">{checkedText(checkedMins)}</span>
          </p>
          {status === "stale" && <p className="mt-1.5 text-[11px] text-slate-500">Earlier times aren&apos;t shown because they may no longer be current.</p>}
        </div>
        {action}
      </div>

      {status === "available" &&
        (slots.length > 0 ? (
          <div role="group" aria-label={`Times at ${p.name}`} className="mt-3 flex flex-wrap gap-2">
            {slots.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={picked === s}
                onClick={() => pick(s)}
                className={`h-9 min-w-16 rounded-full border px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  picked === s ? "border-navy bg-navy text-white" : "border-slate-300 text-ink hover:border-brand hover:bg-brand-light"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-[12px] text-slate-500">No times in the part of the day you chose.</p>
        ))}

      <div className={`grid transition-[grid-template-rows] duration-400 ${panelOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="mt-4 rounded-lg bg-slate-50 p-4 text-[12px] leading-relaxed text-slate-600" aria-live="polite">
            {sent ? (
              <p>
                <span className="font-semibold text-ink">Example only — nothing was sent.</span> With a real provider, your request would wait for them to accept it.
                A time isn&apos;t booked until they do.
              </p>
            ) : (
              <>
                <p>
                  {picked ? (
                    <>
                      You picked <span className="font-semibold text-ink">{picked}</span> at {p.name}.
                    </>
                  ) : (
                    <>Ask {p.name} for a time today.</>
                  )}{" "}
                  It isn&apos;t booked until the provider accepts.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(true)}
                  className="mt-3 inline-flex h-8 items-center rounded-full bg-navy px-4 text-[12px] font-semibold text-white transition-all duration-300 hover:bg-brand hover:text-ink"
                >
                  {picked ? `Request ${picked}` : "Send request"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function AvailabilityFinder() {
  const [area, setArea] = useState("");
  const [service, setService] = useState<Service | "Any">("Any");
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("any");
  const [onlyWithTimes, setOnlyWithTimes] = useState(false);
  const [sort, setSort] = useState<SortOption>("Relevance");
  const [location, setLocation] = useState<LocationState>({ status: "idle" });
  // Client-only so server and browser render the same markup.
  const [checkedAt, setCheckedAt] = useState<string | null>(null);
  const areaRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCheckedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  }, []);

  const requestLocation = async () => {
    setLocation({ status: "asking" });
    const coords = await requestApproximateLocation();
    // Round to ~1 km so the exact position is never held.
    setLocation(coords ? { status: "ready", coords: { lat: +coords.lat.toFixed(2), lng: +coords.lng.toFixed(2) } } : { status: "denied" });
    if (coords) setSort("Nearest");
  };

  const findAnother = () => {
    document.getElementById("availability-search")?.scrollIntoView({ behavior: "smooth", block: "center" });
    areaRef.current?.focus({ preventScroll: true });
  };

  const results = useMemo(() => {
    const q = area.trim().toLowerCase();
    const list = exampleProviders
      .filter((p) => service === "Any" || p.service === service)
      .filter((p) => !q || p.town.toLowerCase().includes(q) || p.postcodeAreas.some((pc) => q.toUpperCase().startsWith(pc)))
      .map((p) => ({
        p,
        slots: p.slots.filter((s) => inTimeOfDay(s, timeOfDay)),
        miles: location.status === "ready" ? milesBetween(location.coords, p) : undefined,
      }))
      .filter((r) => !onlyWithTimes || (r.p.status === "available" && r.slots.length > 0));

    const by: Partial<Record<SortOption, (a: (typeof list)[number], b: (typeof list)[number]) => number>> = {
      "Earliest time": (a, b) => (a.slots[0] ?? "99").localeCompare(b.slots[0] ?? "99"),
      Nearest: (a, b) => (a.miles ?? 0) - (b.miles ?? 0),
      "Recently checked": (a, b) => a.p.checkedMinsAgo - b.p.checkedMinsAgo,
    };
    return by[sort] ? [...list].sort(by[sort]) : list;
  }, [area, service, timeOfDay, onlyWithTimes, sort, location]);

  const withTimes = results.filter((r) => r.p.status === "available" && r.slots.length > 0).length;

  return (
    <>
      <Reveal>
        <div id="availability-search" className="scroll-mt-40 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_48px_-32px_rgba(15,23,42,0.35)]">
          <div className="grid gap-4 md:grid-cols-[1fr_1fr_1fr_1fr]">
            <label className="block">
              <span className="text-[12px] font-bold text-ink">Town, city or postcode area</span>
              <input ref={areaRef} value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. Leeds or LS1" className={`mt-1.5 ${field}`} />
            </label>
            <div>
              <span className="text-[12px] font-bold text-ink">Or</span>
              <button
                type="button"
                onClick={requestLocation}
                disabled={location.status === "asking"}
                className="mt-1.5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 text-[12px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand disabled:opacity-60"
              >
                {location.status === "asking" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                {location.status === "ready" ? "Using approximate location" : "Use my approximate location"}
              </button>
              <p className="mt-1 text-[11px] text-slate-500" aria-live="polite">
                {location.status === "denied" ? "Location wasn't shared — enter a town instead." : "Your browser will ask first. Rounded, never saved."}
              </p>
            </div>
            <label className="block">
              <span className="text-[12px] font-bold text-ink">Service</span>
              <span className="mt-1.5 block">
                <Select value={service} onChange={setService}>
                  <option value="Any">Any service</option>
                  {services.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
              </span>
            </label>
            <label className="block">
              <span className="text-[12px] font-bold text-ink">Time of day</span>
              <span className="mt-1.5 block">
                <Select value={timeOfDay} onChange={setTimeOfDay}>
                  {timesOfDay.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </Select>
              </span>
            </label>
          </div>
          <label className="mt-3 flex w-fit cursor-pointer items-center gap-2 text-[13px] text-ink">
            <input type="checkbox" checked={onlyWithTimes} onChange={(e) => setOnlyWithTimes(e.target.checked)} className="h-4 w-4 cursor-pointer accent-[#ffc20e]" />
            Only show providers with times today
          </label>
          <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
            Your vehicle can be added when you request a time. Choosing one doesn&apos;t confirm a provider can work on it.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink">Providers</h2>
          <p className="mt-1 text-[13px] text-slate-600" aria-live="polite">
            <span className="font-bold text-ink">
              {results.length} example provider{results.length === 1 ? "" : "s"}
            </span>{" "}
            · {withTimes} with times today{checkedAt && ` · checked ${checkedAt}`}
          </p>
        </div>
        <label className="block w-52">
          <span className="text-[12px] font-bold text-ink">Sort</span>
          <span className="mt-1.5 block">
            <Select value={sort} onChange={setSort}>
              {sortOptions.map((s) => (
                <option key={s} disabled={s === "Nearest" && location.status !== "ready"}>
                  {s === "Nearest" && location.status !== "ready" ? "Nearest (use location)" : s}
                </option>
              ))}
            </Select>
          </span>
        </label>
      </div>

      {results.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {results.map(({ p, slots, miles }) => (
            <ProviderCard key={p.id} p={p} slots={slots} miles={miles} onFindAnother={findAnother} />
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center text-[13px] text-slate-500">
          No example providers match. Try a wider area, another service, or clear a filter.
        </p>
      )}
    </>
  );
}
