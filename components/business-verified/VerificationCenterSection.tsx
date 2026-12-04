"use client";
import Image from "next/image";
import { useState } from "react";
import s from "./business-verified.module.css";

export function VerificationCenterSection() {
  const [msg, setMsg] = useState("");
  return (
    <section className={s.sec}>
      <div className={s.w}>
        <p className={s.eb}>For businesses</p>
        <h2>Business verification center</h2>
        <p className={s.sub}>Private to authorized representatives. <span className={s.tag}>PROTOTYPE — SYNTHETIC REGISTRY, NOTHING IS SENT</span></p>
        <div className={s.vc}>
          <div>
            <p>Sign in with your business seller account. Only authorized representatives can apply.</p>
            <button className={s.btn} onClick={() => setMsg("Demo only: no sign-in happens and nothing is sent.")}>Sign in (demo)</button>
            <div className={s.note} role="status" style={{ marginTop: 12 }}>{msg}</div>
          </div>
          <div className={`${s.img} ${s.sign}`}>
            <Image
              src="/images/business-verified/business-verified-signing.webp"
              alt="Person signing a document"
              fill
              sizes="(max-width: 860px) 100vw, 560px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
