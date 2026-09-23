import PricingGrid from '../components/PricingGrid.jsx';

export default function Membership() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="num">MEMBERSHIP</span>
          <h1>Pick your plan.</h1>
          <p className="lede">
            Placeholder pricing &mdash; update with your real rates and
            inclusions.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <PricingGrid />
          <p className="pricing-note">
            Placeholder rates in KSh &mdash; replace with confirmed pricing and
            terms.
          </p>
        </div>
      </section>
    </>
  );
}