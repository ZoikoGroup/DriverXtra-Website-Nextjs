import Image from "next/image";
import s from "./certified-partner.module.css";

export function CertifiedPartnerHeroSection() {
  return (
    <header className={s.hero}>
      <div className={`${s.w} ${s.heroGrid}`}>
        <div>
          <p className={s.eb}>Trust &amp; safety / verification</p>
          <h1>Certified Partner</h1>
          <p>
            A DriverXtra programme status for organizations that currently meet published
            criteria — for named services, in named locations, for a stated period.
          </p>
        </div>
        <div className={s.img}>
          <Image src="/images/certified-partner/certified-partner-hero.webp" alt="Technician working in a partner workshop" fill priority sizes="(max-width: 860px) 100vw, 480px" style={{ objectFit: "cover" }} />
        </div>
      </div>
    </header>
  );
}
