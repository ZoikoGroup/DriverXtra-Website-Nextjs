import s from "./promotions-analytics.module.css";

export function PromotionsHeroSection() {
  return (
    <header className={s.hero}>
      <div className={s.w}>
        <h1>Promotions &amp; Analytics</h1>
        <p>
          Plan honest promotions and understand their results. What you can use depends on
          your market and account — nothing here is live yet.
        </p>
      </div>
    </header>
  );
}
