import { QuoteForm } from "./QuoteForm";

/** Sits above the footer on every page, so a quote is always one scroll away. */
export function QuoteSection({ phone, rating }: { phone: string; rating: { label: string; count: number } }) {
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  return (
    <section className="quote-band" id="quote" aria-labelledby="quote-title">
      <div className="wrap quote-grid">
        <div className="quote-side">
          <span className="tag-leaf">Free quote · No pressure</span>
          <h2 id="quote-title">Tell us what you need. We&rsquo;ll call you back.</h2>
          <div className="quote-photos" aria-hidden="true">
            <img src="/photos/van.jpg" alt="" loading="lazy" />
            <img src="/photos/roof.jpg" alt="" loading="lazy" />
          </div>
          <ul className="ticks">
            <li>Local team based in Lancing</li>
            <li>{rating.label} on Google · {rating.count} reviews</li>
            <li>Or just call <a href={tel}>{phone}</a></li>
          </ul>
        </div>
        <div className="quote-card">
          <QuoteForm phone={phone} />
        </div>
      </div>
    </section>
  );
}
