"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, KeyRound, LogIn, LogOut, Monitor, Plus, ShieldCheck, Smartphone, TriangleAlert, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { demoActivity, demoDevices, demoMethods, type MethodId } from "./data";

const primaryBtn =
  "btn-shine inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";
const panel = "rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

const strengthLabel = (score: number) => (score >= 85 ? "Strong" : score >= 55 ? "Good" : "Basic");

/** Sample Security Centre. Synthetic data — nothing is connected to a real account. */
export default function SecurityCentre() {
  const [signedIn, setSignedIn] = useState(false);
  const [on, setOn] = useState<Record<MethodId, boolean>>(() => Object.fromEntries(demoMethods.map((m) => [m.id, m.defaultOn])) as Record<MethodId, boolean>);
  const [devices, setDevices] = useState(demoDevices);

  const score = demoMethods.reduce((n, m) => n + (on[m.id] ? m.weight : 0), 0);
  const strength = strengthLabel(score);

  const signOut = () => {
    setSignedIn(false);
    setOn(Object.fromEntries(demoMethods.map((m) => [m.id, m.defaultOn])) as Record<MethodId, boolean>);
    setDevices(demoDevices);
  };

  if (!signedIn) {
    return (
      <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
        <Reveal delay={150}>
          <p className="text-[15px] text-ink">Sign in to review your sign-in methods, devices and recent activity.</p>
          <button type="button" onClick={() => setSignedIn(true)} className={`${primaryBtn} mt-4`}>
            <LogIn className="h-4 w-4" /> Sign in (demo)
          </button>
          <p className="mt-3 text-[12px] text-slate-500">The demo uses a sample account — you won&apos;t be asked for any details.</p>
        </Reveal>
        <Reveal direction="left" delay={200}>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/account-security/security-centre-laptop.webp"
              alt="An open laptop on a white desk next to a plant and a yellow mug"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mt-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-ink">SA</span>
          <div>
            <p className="text-[14px] font-semibold">Sample account</p>
            <p className="text-[12px] text-slate-300">s•••@example.com · demo data</p>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="inline-flex h-9 items-center gap-2 rounded-full border border-white/30 px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-white"
        >
          <LogOut className="h-4 w-4" /> Sign out of demo
        </button>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <section className={panel} aria-labelledby="sc-methods">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="sc-methods" className="text-[15px] font-bold text-ink">
              Sign-in methods
            </h3>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${strength === "Strong" ? "bg-emerald-50 text-emerald-700" : strength === "Good" ? "bg-amber-50 text-amber-800" : "bg-red-50 text-red-700"}`}
            >
              {strength}
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={score} aria-label="Sign-in strength">
            <div
              className={`h-full rounded-full transition-all duration-700 ${strength === "Strong" ? "bg-emerald-500" : strength === "Good" ? "bg-brand" : "bg-red-500"}`}
              style={{ width: `${score}%` }}
            />
          </div>
          <ul className="mt-4 divide-y divide-slate-100">
            {demoMethods.map((m) => {
              const active = on[m.id];
              return (
                <li key={m.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-start gap-3">
                    <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors ${active ? "bg-navy text-brand" : "bg-slate-100 text-slate-400"}`}>
                      <KeyRound className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold text-ink">{m.label}</p>
                      <p className="text-[12px] text-slate-500">{active ? m.detail : "Not set up"}</p>
                    </div>
                  </div>
                  {m.id === "password" ? (
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-emerald-700">
                      <Check className="h-3.5 w-3.5" /> On
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setOn((s) => ({ ...s, [m.id]: !s[m.id] }))}
                      aria-pressed={active}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                        active ? "border-slate-300 text-ink hover:border-red-500 hover:text-red-700" : "border-brand bg-brand text-ink hover:bg-brand-dark"
                      }`}
                    >
                      {active ? (
                        <>
                          <X className="h-3.5 w-3.5" /> Remove
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" /> Add
                        </>
                      )}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          {!on.passkey && <p className="mt-2 text-[12px] text-slate-500">Tip: add a passkey — it resists fake sign-in pages.</p>}
          {!on.backup && <p className="mt-1 text-[12px] text-slate-500">Tip: set up backup codes so you can get back in if you lose your phone.</p>}
        </section>

        <div className="space-y-5">
          <section className={panel} aria-labelledby="sc-devices">
            <h3 id="sc-devices" className="text-[15px] font-bold text-ink">
              Signed-in devices
            </h3>
            <ul className="mt-3 space-y-3">
              {devices.map((d) => {
                const Icon = d.name.startsWith("iPhone") ? Smartphone : Monitor;
                return (
                  <li key={d.id} className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="flex items-start gap-2.5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      <span>
                        <span className="block font-semibold text-ink">{d.name}</span>
                        <span className="text-[12px] text-slate-500">
                          {d.place} · {d.when}
                        </span>
                      </span>
                    </span>
                    {d.current ? (
                      <span className="text-[11px] font-bold text-emerald-700">This device</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDevices((list) => list.filter((x) => x.id !== d.id))}
                        className="text-[12px] font-semibold text-blue-700 underline underline-offset-2 transition-colors hover:text-red-700"
                      >
                        Sign out
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            {devices.length === 1 && <p className="mt-3 animate-fade-up text-[12px] text-emerald-700">Only this device is signed in.</p>}
          </section>

          <section className={panel} aria-labelledby="sc-activity">
            <h3 id="sc-activity" className="text-[15px] font-bold text-ink">
              Recent activity
            </h3>
            <ul className="mt-3 space-y-2.5 text-[13px]">
              {demoActivity.map((a) => (
                <li key={a.what} className="flex gap-2.5">
                  {a.unusual ? <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" /> : <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />}
                  <span>
                    <span className="block text-ink">{a.what}</span>
                    <span className="text-[12px] text-slate-500">{a.when}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
