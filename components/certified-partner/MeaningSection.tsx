import s from "./certified-partner.module.css";

const MEANS = [
  "The organization meets DriverXtra programme criteria version CP-DEMO-1.0",
  "For the specific services and locations shown",
  "Between the dates shown, checked on the date shown",
];
const NOT = [
  "A guarantee of any vehicle, repair outcome or payment",
  "Coverage for services or locations not listed",
  "An official licence or third-party accreditation",
];

export function MeaningSection() {
  return (
    <section className={`${s.sec} ${s.alt}`}>
      <div className={s.w}>
        <p className={s.eb}>What it is</p>
        <h2>What it means — and what it doesn&rsquo;t</h2>
        <div className={s.two}>
          <div className={s.panel}><b>✓ It means</b>
            <ul className={s.list}>{MEANS.map((t) => <li key={t}><span className={s.y}>✓</span>{t}</li>)}</ul></div>
          <div className={s.panel}><b>✕ It doesn&rsquo;t mean</b>
            <ul className={s.list}>{NOT.map((t) => <li key={t}><span className={s.n}>✕</span>{t}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
