import s from "./business-verified.module.css";

const CHECKED = [
  "Legal name and registration number with an official registry",
  "Registration is active in the jurisdiction",
  "The seller account is linked to that entity",
  "The applicant's authority to act for it",
];
const NOT_CHECKED = [
  "Vehicle condition, history or title",
  "How the business treats customers",
  "Payment protection or delivery",
  "Licences for specific products, unless shown separately",
];

export function CheckedLimitsSection() {
  return (
    <section className={`${s.sec} ${s.alt}`}>
      <div className={s.w}>
        <p className={s.eb}>Checks &amp; limits</p>
        <h2>What&rsquo;s checked — and what isn&rsquo;t</h2>
        <div className={s.two}>
          <div className={s.panel}><b>✓ Checked (proposed)</b>
            <ul className={s.list}>{CHECKED.map((t) => <li key={t}><span className={s.y}>✓</span>{t}</li>)}</ul></div>
          <div className={s.panel}><b>✕ Not checked</b>
            <ul className={s.list}>{NOT_CHECKED.map((t) => <li key={t}><span className={s.n}>✕</span>{t}</li>)}</ul></div>
        </div>
        <p className={s.note} style={{ marginTop: 12 }}>Tax IDs, owners&rsquo; personal details and documents are never published.</p>
      </div>
    </section>
  );
}
