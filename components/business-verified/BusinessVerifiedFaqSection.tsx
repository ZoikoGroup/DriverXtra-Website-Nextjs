import s from "./business-verified.module.css";

const FAQS: [string, string][] = [
  ["What does “Business Verified” mean?", "Registration details for a named legal entity were checked against an official source on the date shown, and linked to this seller account. It doesn't cover how the business trades."],
  ["Does Business Verified protect my purchase?", "No. It isn't payment protection or insurance. Pay only through the methods in Buyer Safety."],
  ["Why is the business name different from the shop name?", "The badge refers to the registered legal entity. A shop may use a different trading name."],
  ["Why doesn't a business show the badge?", "It may not have applied, be in review, have an expired check, or the check couldn't be completed. No badge isn't a mark against the seller."],
  ["How is this different from Verified Seller or Identity Verified?", "Those cover other checks. Business Verified is only about a registered legal entity and its link to this account."],
  ["Do you publish tax IDs or owners' details?", "No. Tax IDs, owners' personal details and documents are never published."],
  ["How often is it rechecked?", "Each check shows a next-check date. If it passes without renewal, the status changes to Expired."],
  ["How do I report the wrong business or misuse of the badge?", "Use Report suspicious behavior on the seller's page and include the public reference shown on the badge."],
];

export function BusinessVerifiedFaqSection() {
  return (
    <section id="faq" className={`${s.sec} ${s.alt}`}>
      <div className={`${s.w} ${s.faq}`}>
        <div><p className={s.eb}>FAQ</p><h2>Business Verified questions</h2></div>
        <div>
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
