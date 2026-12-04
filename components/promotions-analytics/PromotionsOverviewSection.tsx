"use client";
import Image from "next/image";
import { useState } from "react";
import s from "./promotions-analytics.module.css";

const MARKETS = ["United Kingdom", "United States", "Canada", "Australia", "India"];

const TYPES = [
  { title: "Discount code", text: "A code customers enter for a stated saving.", img: "/images/promotions-analytics/promo-discount-code.webp", alt: "Calculator and tax paperwork on a desk" },
  { title: "Vehicle offer", text: "A price reduction on a specific vehicle.", img: "/images/promotions-analytics/promo-vehicle-offer.webp", alt: "Grey sports coupe" },
  { title: "Service promotion", text: "A reduced price on a named service.", img: "/images/promotions-analytics/promo-service-promotion.webp", alt: "Car in a workshop" },
  { title: "Sponsored placement", text: "Paid visibility, always labelled as Ad.", img: "/images/promotions-analytics/promo-sponsored-placement.webp", alt: "Dark sedan driving on a road" },
];

const REQUIREMENTS = [
  "A business account in good standing for the market",
  "An accurate listing or service the offer applies to",
  "A real comparison price for any “was” price, with its source",
  "Clear conditions, caps and an end date",
  "Agreement to the advertising policy",
];

export function PromotionsOverviewSection() {
  const [market, setMarket] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className={s.sec}>
      <div className={s.w}>
        <div className={s.selectRow}>
          <div className={s.field}>
            <label className={s.lbl} htmlFor="pa-market">Market</label>
            <select id="pa-market" className={s.select} value={market} onChange={(e) => setMarket(e.target.value)}>
              <option value="">Choose a market</option>
              {MARKETS.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <span className={s.note} role="status">
            {market ? `Promotions aren't confirmed in ${market}.` : "Promotions aren't confirmed in any market."}
          </span>
        </div>

        <h2 className={s.h3}>Types of promotion</h2>
        <div className={s.typeGrid}>
          {TYPES.map((t) => (
            <div className={s.typeCard} key={t.title}>
              <div className={s.typeImg}>
                <Image src={t.img} alt={t.alt} fill sizes="(max-width: 520px) 100vw, (max-width: 860px) 50vw, 25vw" style={{ objectFit: "cover" }} />
              </div>
              <div className={s.typeBody}>
                <span className={s.proposed}><i />Proposed</span>
                <b>{t.title}</b>
                <p>{t.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={s.two} style={{ marginTop: 0 }}>
          <div className={s.panel}>
            <h3 className={s.h3}>Before you can promote</h3>
            <ul className={s.list}>
              {REQUIREMENTS.map((r) => <li key={r}><span className={s.y}>✓</span>{r}</li>)}
            </ul>
            <p className={s.note}>Meeting these doesn&rsquo;t entitle you to run promotions.</p>
          </div>
          <div className={s.panel}>
            <h3 className={s.h3}>How results would be measured</h3>
            <p style={{ color: "var(--mut)", margin: "0 0 10px" }}>
              Reports show totals across many people — never individual customers. Small numbers are hidden to protect privacy, and delayed or estimated data is clearly marked.
            </p>
            <p className={s.note}>Attribution shows associations, not proof that a promotion caused a sale.</p>
            <button className={s.ghost} onClick={() => setSent(true)}>Ask about promotions</button>
            <p className={s.statusMsg} role="status">
              {sent ? "Demo only: nothing is sent." : "An enquiry doesn't create a promotion or any billing."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
