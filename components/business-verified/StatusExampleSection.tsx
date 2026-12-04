"use client";
import { useState } from "react";
import s from "./business-verified.module.css";

type Status = { dot: string; text: string; badge: string; rows: [string, string][] };

const STATUSES: Record<string, Status> = {
  Verified: { dot: "#4ade80", badge: "Business Verified", text: "Business Verified: registration details for this legal entity were checked on 14 Oct 2026.",
    rows: [["Legal entity", "Example Motors Limited"], ["Jurisdiction", "England and Wales"], ["Source", "Official company register"], ["Checked", "14 Oct 2026 · next check due by 14 Oct 2027"], ["Public reference", "BV-PUB-7Q2F"], ["Last status change", "Verified, 14 Oct 2026"]] },
  "In review": { dot: "#f5b400", badge: "In review", text: "Verification is in progress. No badge is shown until the check is complete.",
    rows: [["Submitted", "10 Oct 2026"], ["Source", "Official company register"], ["Last status change", "In review, 10 Oct 2026"]] },
  "Not verified": { dot: "#9aa4bb", badge: "", text: "This seller hasn't been through business verification. That says nothing about how they trade.",
    rows: [["Status", "No business check on record"]] },
  Expired: { dot: "#e5792f", badge: "Check expired", text: "The last check is out of date and hasn't been renewed. The badge is no longer shown.",
    rows: [["Legal entity", "Example Motors Limited"], ["Last checked", "14 Oct 2025"], ["Expired", "14 Oct 2026"], ["Last status change", "Expired, 14 Oct 2026"]] },
  "Temporarily unavailable": { dot: "#9aa4bb", badge: "Status unavailable", text: "Status can't be shown right now. Try again later; nothing about the business has changed.",
    rows: [["Last status change", "Not available"]] },
  "Couldn't check": { dot: "#d33a3a", badge: "Couldn't check", text: "We couldn't match this business to an official record, so no badge is shown.",
    rows: [["Source", "Official company register"], ["Result", "No matching record found"], ["Last status change", "Couldn't check, 12 Oct 2026"]] },
};

export function StatusExampleSection() {
  const [key, setKey] = useState("Verified");
  const [copied, setCopied] = useState(false);
  const st = STATUSES[key];

  return (
    <section className={s.sec}>
      <div className={s.w}>
        <p className={s.eb}>Example</p>
        <h2>How a business status appears</h2>
        <p className={s.sub}>Switch states to see how each is shown.</p>
        <div className={s.panel}>
          <b style={{ fontSize: 13 }}>Status</b>
          <div className={s.tabs} role="tablist">
            {Object.keys(STATUSES).map((k) => (
              <button key={k} role="tab" aria-selected={k === key} className={s.tab} onClick={() => setKey(k)}>{k}</button>
            ))}
          </div>
        </div>
        <div className={s.ex}>
          <div className={s.panel} aria-live="polite">
            <div className={s.biz}>
              <div className={s.logo}>EM</div>
              <div><b>Example Motors</b> <small style={{ display: "inline" }}>(trading name)</small><small>Seller account · Leeds</small></div>
            </div>
            {st.badge && <span className={s.badge}><i style={{ background: st.dot }} />{st.badge}</span>}
            <div>{st.text}</div>
            <dl className={s.dl}>
              {st.rows.map(([k, v]) => (
                <div key={k} style={{ display: "contents" }}>
                  <dt>{k}</dt>
                  <dd>
                    {v}
                    {k === "Public reference" && (
                      <> <a href="#" style={{ fontWeight: 400, fontSize: 12 }} onClick={(e) => { e.preventDefault(); navigator.clipboard?.writeText(v); setCopied(true); }}>{copied ? "Copied" : "Copy"}</a></>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p style={{ margin: "14px 0 0", textAlign: "center", fontSize: 12 }}><a href="#faq">View what this means</a></p>
          </div>
          <div className={s.panel}>
            <b style={{ fontSize: 13 }}>Safe buying — every time</b>
            <ul className={s.list}>
              <li><span className={s.y}>✓</span><span>Pay only through the methods in <a href="/buyer-safety">Buyer Safety</a>.</span></li>
              <li><span className={s.n}>✕</span><span>Never share one-time codes or passwords.</span></li>
              <li><span className={s.y}>⚑</span><span><a href="/report">Report suspicious behavior</a>.</span></li>
            </ul>
            <p className={s.note}>A badge doesn&rsquo;t insure a transaction.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
