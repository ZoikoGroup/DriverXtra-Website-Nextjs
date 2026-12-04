import s from "./business-verified.module.css";

const ITEMS = [
  ["Entity exists", "Registered with an official registry"],
  ["Active registration", "Not dissolved or struck off"],
  ["Account link", "This seller account belongs to it"],
  ["Representative authority", "The applicant can act for it"],
  ["Not covered", "Seller behavior, vehicles, payments"],
];

export function MeaningSection() {
  return (
    <section className={`${s.sec} ${s.alt}`}>
      <div className={s.w}>
        <p className={s.eb}>Meaning</p>
        <h2>Separate facts, separately checked</h2>
        <p className={s.sub}>Each is its own claim, with its own source and date. One doesn&rsquo;t imply another.</p>
        <div className={s.cards}>
          {ITEMS.map(([t, d]) => (
            <div className={s.mc} key={t}><b>{t}</b><span>{d}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
