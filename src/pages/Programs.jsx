import ServicesGrid from '../components/ServicesGrid.jsx';

export default function Programs() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="num">WHAT WE OFFER</span>
          <h1>Six ways to get after it.</h1>
          <p className="lede">
            Every program is led by a certified coach and built around real
            goals &mdash; strength, endurance, weight loss, or skill.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ padding: 0 }}>
          <ServicesGrid />
        </div>
      </section>
    </>
  );
}