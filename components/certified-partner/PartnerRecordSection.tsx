"use client";
import { useState } from "react";
import s from "./certified-partner.module.css";
import { PARTNER_STATUSES } from "./partnerStatuses";

export function PartnerRecordSection() {
  const [key, setKey] = useState("Active");
  const st = PARTNER_STATUSES[key];

  return (
    <section className={s.sec}>
      <div className={s.w}>
        <p className={s.eb}>Example</p>
        <h2>How a partner record appears</h2>
        <p className={s.sub}>Switch states to see each.</p>
        <div className={s.panel}>
          <b style={{ fontSize: 13 }}>Status</b>
          <div className={s.tabs} role="tablist">
            {Object.keys(PARTNER_STATUSES).map((k) => (
              <button key={k} role="tab" aria-selected={k === key} className={s.tab} onClick={() => setKey(k)}>{k}</button>
            ))}
          </div>
        </div>
        <div className={s.panel} style={{ marginTop: 14 }} aria-live="polite">
          <div className={s.biz}>
            <div className={s.logo} style={{ color: "#f5b400" }}>EA</div>
            <div>
              <b>Example Auto Care Ltd</b>
              <small>Programme: DriverXtra Service Partner · record CP-7Q2F</small>
            </div>
          </div>
          {st.badge && <span className={s.badge}><i style={{ background: st.dot }} />{st.badge}</span>}
          <div>{st.text}</div>
          <dl className={s.dl} style={{ gridTemplateColumns: "130px 1fr" }}>
            {st.rows.map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{k}</dt>
                <dd>{v}{k === "Criteria" && <> · <a href="/certified-partner/criteria">Read criteria</a></>}</dd>
              </div>
            ))}
          </dl>
          {st.note && <div className={s.warn}>ⓘ {st.note}</div>}
        </div>
      </div>
    </section>
  );
}
