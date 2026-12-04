import Image from "next/image";
import s from "./business-verified.module.css";

export function BusinessVerifiedHeroSection() {
  return (
    <header className={s.hero}>
      <div className={`${s.w} ${s.heroGrid}`}>
        <div>
          <p className={s.eb}>Trust &amp; safety / verification</p>
          <h1>Business Verified</h1>
          <p>
            A dated check that a registered legal entity exists and is linked to a seller
            account. It&rsquo;s about who the business is — not how it trades.
          </p>
        </div>
        <div className={s.img}>
          <Image
            src="/images/business-verified/business-verified-hero.webp"
            alt="Dark coupe parked at sunset"
            fill
            priority
            sizes="(max-width: 860px) 100vw, 480px"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </header>
  );
}
