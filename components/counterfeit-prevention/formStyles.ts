export const inputBase =
  "w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
export const borderFor = (bad: boolean) => (bad ? "border-red-500" : "border-slate-300");
export const label = "block text-[12px] font-semibold text-ink";
export const formCard = "max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6";
export const submitBtn =
  "btn-shine mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";
export const ghostBtn =
  "inline-flex h-10 items-center gap-2 rounded-full border border-slate-300 px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink";
export const errorText = "mt-1.5 animate-fade-up text-[12px] font-medium text-red-700";

/** Demo reference such as CF-48213. Created on submit only, so it never affects hydration. */
export const makeRef = (prefix: string) => `${prefix}-${Math.floor(10000 + Math.random() * 90000)}`;
