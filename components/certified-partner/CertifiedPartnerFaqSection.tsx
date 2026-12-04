import s from "./certified-partner.module.css";

const FAQS: [string, string][] = [
  ["What is a Certified Partner?", "A DriverXtra programme status. It means an organization currently meets DriverXtra's published programme criteria for the services and locations shown."],
  ["Is it an official or government certification?", "No. It's a DriverXtra programme status, not a licence or third-party accreditation."],
  ["Does it guarantee a repair or a purchase?", "No. It doesn't guarantee any vehicle, repair outcome or payment."],
  ["Is a Certified Partner paid to be listed?", "A partner may have a commercial agreement with DriverXtra. That doesn't affect whether the criteria are met."],
  ["How is this different from Business Verified?", "Business Verified checks that a registered legal entity exists and is linked to an account. Certified Partner is about meeting programme criteria for named services and locations."],
  ["Why are only some services shown?", "Only services and locations that meet the criteria are listed. Anything not shown isn't covered."],
  ["How can I check a badge is real?", "Use the public record reference shown with the badge and check it on this page. A badge copied into an image or listing can't be trusted on its own."],
  ["How do I report a fake or misused badge?", "Use Report suspicious behavior on the listing and include the public record reference, if there is one."],
];

export function CertifiedPartnerFaqSection() {
  return (
    <section id="faq" className={s.sec}>
      <div className={`${s.w} ${s.faq}`}>
        <div><p className={s.eb}>FAQ</p><h2>Certified Partner questions</h2></div>
        <div>
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
