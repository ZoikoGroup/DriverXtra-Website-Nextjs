import s from "./promotions-analytics.module.css";

const FAQS: [string, string][] = [
  ["What is Promotions & Analytics?", "A proposed Growth destination for promotion guidance and, only where enabled, authorized campaign management and aggregate reporting. This page doesn't mean any tool is live yet."],
  ["Can I start a promotion immediately?", "No. Promotions aren't confirmed in any market yet. Where they're enabled, you'll need to meet the requirements first, and meeting them doesn't entitle you to run a promotion."],
  ["Does a campaign inquiry reserve an ad spot?", "No. An enquiry doesn't create a promotion, reserve placement or bill you."],
  ["Are all discounts available to everyone?", "No. Availability depends on your market, account standing and the offer's conditions."],
  ["How are savings calculated?", "Savings compare the offer price with a real comparison price, shown with its source and date. A “was” price must be one the item was genuinely offered at."],
  ["What is a sponsored listing?", "Paid visibility that's always labelled as Ad. It's separate from organic results and doesn't change a seller's verification status."],
  ["Are analytics live?", "Not yet. Where reporting is enabled, it shows aggregate results only, and any delayed or estimated data is marked."],
  ["What does an impression mean?", "One time a promotion was shown on a screen. It doesn't mean someone read or noticed it."],
  ["What is click-through rate?", "Clicks divided by impressions, shown as a percentage."],
  ["Is a lead the same as a sale?", "No. A lead is an enquiry or contact request. A sale may or may not follow."],
  ["What does “attributed” mean?", "A report links a promotion with an outcome. That's an association, not proof the promotion caused it."],
  ["Why do counts change?", "Numbers can be delayed or estimated, and are corrected as late events arrive or invalid activity is removed."],
  ["Why is a report row withheld?", "Rows with small numbers are hidden to protect people's privacy."],
  ["Does the dashboard display confidential customer data?", "No. Reports show totals across many people, never individual customers."],
  ["Can my staff export results?", "Where reporting is enabled, authorized staff on your business account can export aggregate reports. Exports follow the same privacy rules."],
  ["Is campaign spend the same as my invoice?", "Not necessarily. Spend in a report is an estimate until billing closes. Your invoice is the record of what you owe."],
  ["Can I pause a promotion?", "Where promotions are enabled, authorized users can pause one. Pausing stops new impressions but doesn't undo past ones."],
  ["How do I challenge a report or campaign decision?", "Use Ask about promotions or Disputes & Appeals, and include the report date and campaign name."],
];

export function PromotionsFaqSection() {
  return (
    <section id="faq" className={`${s.sec} ${s.alt}`}>
      <div className={`${s.w} ${s.faq}`}>
        <div><p className={s.eb}>FAQ</p><h2>Promotions &amp; Analytics questions</h2></div>
        <div>
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
