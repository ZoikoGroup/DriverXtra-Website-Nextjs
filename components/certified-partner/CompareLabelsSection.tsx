import Link from "next/link";
import s from "./certified-partner.module.css";

const ROWS: { label: string; href?: string; checked: string; about: string }[] = [
  { label: "Identity Verified", href: "/identity-verified", checked: "A person's identity linked to an account", about: "A person" },
  { label: "Verified Seller", href: "/verified-seller", checked: "Specific seller-account checks", about: "A seller account" },
  { label: "Business Verified", href: "/business-verified", checked: "A registered legal entity and its account link", about: "A legal entity" },
  { label: "Certified Partner", checked: "DriverXtra programme criteria for named services and locations", about: "A programme relationship" },
];

export function CompareLabelsSection() {
  return (
    <section className={s.sec}>
      <div className={s.w}>
        <p className={s.eb}>Compare labels</p>
        <h2>Four labels, different checks</h2>
        <p className={s.sub}>Each is checked separately. They don&rsquo;t add up to a score.</p>
        <div className={s.tblWrap}>
          <table className={s.tbl}>
            <thead><tr><th>Label</th><th>What&rsquo;s checked</th><th>About</th></tr></thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label}>
                  <td>{r.href ? <Link href={r.href}>{r.label}</Link> : r.label}</td>
                  <td>{r.checked}</td>
                  <td>{r.about}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
