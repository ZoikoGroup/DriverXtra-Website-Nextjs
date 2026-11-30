"use client";

import { useState } from "react";
import { ChevronDown, Info } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ChipGroup from "@/components/ev-finance/ChipGroup";
import { regions, setRegion, useRegion, type RegionName } from "@/lib/region";
import { conditionTips, conditions, planTips, plans, roleTips, roles, type Condition, type Plan, type Role } from "./data";

const selectCls =
  "h-11 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** Optional planning context. Choices only tailor the tips shown — never a business check. */
export default function BusinessContext() {
  const market = useRegion();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [condition, setCondition] = useState<Condition>("Not sure");

  const tips = [plan && planTips[plan], role && roleTips[role], conditionTips[condition]].filter(Boolean) as string[];

  return (
    <div className="mt-6 space-y-3">
      <Reveal delay={100}>
        <ChipGroup legend="What are you planning?" name="fleet-plan" options={plans} value={plan} onChange={setPlan} />
      </Reveal>
      <Reveal delay={150}>
        <ChipGroup legend="Your role" name="fleet-role" options={roles} value={role} onChange={setRole} />
      </Reveal>
      <Reveal delay={200}>
        <div className="flex flex-wrap gap-3">
          {(
            [
              ["fleet-market", "Market", market, (v: string) => setRegion(v as RegionName), regions.map((r) => r.name)],
              ["fleet-condition", "Vehicle condition", condition, (v: string) => setCondition(v as Condition), conditions],
            ] as const
          ).map(([id, label, value, onChange, options]) => (
            <div key={id} className="w-full sm:w-48">
              <label htmlFor={id} className="text-[12px] font-semibold text-ink">
                {label}
              </label>
              <span className="relative mt-1.5 block">
                <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={selectCls}>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </span>
            </div>
          ))}
        </div>
      </Reveal>

      <div aria-live="polite">
        {tips.length > 0 && (
          <div className="mt-2 animate-fade-up rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-[13px] font-bold text-ink">
              <Info className="h-4 w-4 text-gold" /> Worth knowing for your plans in {market}
            </p>
            <ul className="mt-2 space-y-1.5 text-[13px] text-slate-700">
              {tips.map((t) => (
                <li key={t} className="flex animate-fade-up gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
