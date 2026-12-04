"use client";
import { useState } from "react";
import s from "./certified-partner.module.css";
import { PARTNER_STATUSES } from "./partnerStatuses";

// Demo lookup only — replace with a real API call.
const DEMO: Record<string, string> = { "CP-7Q2F": "Active", "CP-3M9K": "Expired", "CP-8T1G": "Withdrawn" };

export function CheckStatusSection() {
  const [ref, setRef] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  function check(e: React.FormEvent) {
    e.preventDefault();
    setResult(DEMO[ref.trim().toUpperCase()] ?? null);
    setSearched(true);
  }

  const st = result ? PARTNER_STATUSES[result] : null;

  return (
    <section className={`${s.sec} ${s.alt}`}>
      <div className={s.w}>
        <p className={s.eb}>Check a status</p>
        <h2>Check a Certified Partner status</h2>
        <p className={s.sub}>Enter the public record reference shown with a badge. Badges copied into images or listings can&rsquo;t be trusted on their own.</p>
        <form className={`${s.panel} ${s.narrow}`} onSubmit={check}>
          <label className={s.lbl} htmlFor="cp-ref">Public record reference</label>
          <div className={s.form}>
            <input id="cp-ref" className={s.input} placeholder="e.g. CP-7Q2F" value={ref} onChange={(e) => setRef(e.target.value)} />
            <button className={s.dark} type="submit">Check</button>
          </div>
          <p className={s.note} style={{ margin: "8px 0 0" }}>Examples: CP-7Q2F, CP-3M9K, CP-8T1G</p>
          <div className={s.result} role="status">
            {searched && st && <><b>{result}</b><div style={{ fontSize: 13 }}>{st.text}</div></>}
            {searched && !st && <div style={{ fontSize: 13 }}>No record found. Check the reference exactly as shown with the badge.</div>}
          </div>
        </form>
      </div>
    </section>
  );
}
