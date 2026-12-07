"use client";

import { useState } from "react";
import { clauseOrder, versions } from "./data";

type VersionId = (typeof versions)[number]["id"];
type Part = { text: string; kind: "same" | "ins" | "del" };

const field = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";

/** Word-level diff (longest common subsequence), merged into runs. */
function diffWords(a: string, b: string): Part[] {
  const x = a.split(/(\s+)/).filter(Boolean);
  const y = b.split(/(\s+)/).filter(Boolean);
  const dp = Array.from({ length: x.length + 1 }, () => new Array<number>(y.length + 1).fill(0));
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) dp[i][j] = x[i] === y[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);

  const out: Part[] = [];
  const push = (text: string, kind: Part["kind"]) => {
    const last = out[out.length - 1];
    if (last && last.kind === kind) last.text += text;
    else out.push({ text, kind });
  };
  let i = 0;
  let j = 0;
  while (i < x.length && j < y.length) {
    if (x[i] === y[j]) {
      push(x[i], "same");
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) push(x[i++], "del");
    else push(y[j++], "ins");
  }
  while (i < x.length) push(x[i++], "del");
  while (j < y.length) push(y[j++], "ins");
  return out;
}

const changeTone = { Changed: "bg-amber-500", Added: "bg-amber-500", Removed: "bg-red-600", Unchanged: "bg-slate-300" } as const;

/** Compare two synthetic versions of Prohibited Content, clause by clause. */
export default function VersionCompare() {
  const [from, setFrom] = useState<VersionId>("0.9");
  const [to, setTo] = useState<VersionId>("1.0");
  const a = versions.find((v) => v.id === from)!;
  const b = versions.find((v) => v.id === to)!;
  const same = from === to;

  const rows = clauseOrder
    .map((c) => {
      const oldText = (a.clauses as Record<string, string>)[c];
      const newText = (b.clauses as Record<string, string>)[c];
      if (!oldText && !newText) return null;
      const change = !oldText ? "Added" : !newText ? "Removed" : oldText === newText ? "Unchanged" : "Changed";
      return { clause: c, change, parts: diffWords(oldText ?? "", newText ?? "") } as const;
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);
  const differ = rows.filter((r) => r.change !== "Unchanged").length;

  return (
    <div className="mt-6">
      <div className="grid max-w-md grid-cols-2 gap-3">
        {[
          { id: "tp-from", label: "From", value: from, set: setFrom },
          { id: "tp-to", label: "To", value: to, set: setTo },
        ].map((s) => (
          <div key={s.id}>
            <label htmlFor={s.id} className="block text-[12px] font-semibold text-ink">
              {s.label}
            </label>
            <select id={s.id} value={s.value} onChange={(e) => s.set(e.target.value as VersionId)} className={`${field} mt-1.5`}>
              {versions.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <p aria-live="polite" className="mt-2 text-[11px] text-slate-500">
        {same ? "Choose two different versions to compare." : `${differ} of ${rows.length} clauses differ · ${a.id}: ${a.note} · ${b.id}: ${b.note}`}
      </p>

      {!same && (
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th scope="col" className="w-1/6 px-3 py-3 font-semibold">
                  Clause
                </th>
                <th scope="col" className="w-1/6 px-3 py-3 font-semibold">
                  Change
                </th>
                <th scope="col" className="px-3 py-3 font-semibold">
                  Text
                </th>
              </tr>
            </thead>
            <tbody key={`${from}-${to}`}>
              {rows.map((r, i) => (
                <tr key={r.clause} className="animate-fade-up border-b border-slate-200 align-top transition-colors hover:bg-white" style={{ animationDelay: `${i * 50}ms` }}>
                  <th scope="row" className="px-3 py-3 font-semibold text-slate-600">
                    {r.clause}
                  </th>
                  <td className="px-3 py-3">
                    <span className="inline-flex items-center gap-1.5 text-[12px] text-amber-700">
                      <span className={`h-1.5 w-1.5 rounded-full ${changeTone[r.change]}`} /> {r.change}
                    </span>
                  </td>
                  <td className="px-3 py-3 leading-relaxed text-ink">
                    {r.parts.map((p, k) =>
                      p.kind === "ins" ? (
                        <ins key={k} className="bg-emerald-50 text-emerald-800 underline decoration-emerald-600 underline-offset-2">
                          <span className="sr-only">[inserted: </span>
                          {p.text}
                          <span className="sr-only">]</span>
                        </ins>
                      ) : p.kind === "del" ? (
                        <del key={k} className="bg-red-50 text-red-700">
                          <span className="sr-only">[removed: </span>
                          {p.text}
                          <span className="sr-only">]</span>
                        </del>
                      ) : (
                        <span key={k}>{p.text}</span>
                      ),
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-[11px] text-slate-500">Inserted text is underlined; removed text is struck through. Screen readers announce both.</p>
    </div>
  );
}
