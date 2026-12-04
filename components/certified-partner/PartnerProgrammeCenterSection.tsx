"use client";
import Image from "next/image";
import { useState } from "react";
import s from "./certified-partner.module.css";

export function PartnerProgrammeCenterSection() {
  const [msg, setMsg] = useState("");
  return (
    <section className={`${s.sec} ${s.alt}`}>
      <div className={s.w}>
        <p className={s.eb}>For partners</p>
        <h2>Partner programme center</h2>
        <p className={s.sub}>For authorized representatives. <span className={s.tag}>PROTOTYPE — NOTHING IS SENT</span></p>
        <div className={s.vc}>
          <div>
            <p>Sign in with your organization account to start or resume an application.</p>
            <button className={s.btn} onClick={() => setMsg("Demo only: no sign-in happens and nothing is sent.")}>Sign in (demo)</button>
            <div className={s.note} role="status" style={{ marginTop: 12 }}>{msg}</div>
          </div>
          <div className={s.img} style={{ minHeight: 300 }}>
            <Image src="/images/certified-partner/certified-partner-programme.webp" alt="People reviewing a partnership agreement" fill sizes="(max-width: 860px) 100vw, 560px" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
