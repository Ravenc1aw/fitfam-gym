import { Link } from 'react-router-dom';
import { contactInfo } from '../data/content.js';
import StatStrip from '../components/StatStrip.jsx';
import ServicesGrid from '../components/ServicesGrid.jsx';
import GalleryPreview from '../components/GalleryPreview.jsx';
import PricingGrid from '../components/PricingGrid.jsx';

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <div className="kicker kicker--hours">Open 7 Days · 4:30am–8:30pm</div>
              <h1>
                Train with
                <br />
                your <em>fit fam.</em>
              </h1>
              <p className="hero-sub">
                Aerobics, cycling, kickboxing, and one-on-one coaching under one
                roof. FIT FAM GYM &amp; FITNESS CENTER is built for people who show
                up for each other.
              </p>
              <div className="hero-actions">
                <Link to="/membership" className="btn btn-solid">
                  Get a membership
                </Link>
                <Link to="/programs" className="btn btn-line">
                  See programs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <StatStrip />

      {/* ABOUT PREVIEW */}
      <section className="about sec">
        <div className="wrap about-grid">
          <div className="about-copy">
            <span className="num">ABOUT US</span>
            <h2
              style={{
                fontSize: 'clamp(34px,4.5vw,52px)',
                marginBottom: '22px',
              }}
            >
              More than a gym. A family that trains together.
            </h2>
            <p>
              FIT FAM GYM &amp; FITNESS CENTER was built around one idea: fitness
              sticks when you&apos;re not doing it alone. Our coaches know your
              name, your goals, and your excuses &mdash; and they show up anyway.
            </p>
            <p>
              Whether you&apos;re chasing a personal best, recovering from a
              layoff, or just starting out, every program here is coached, not
              just scheduled.
            </p>
            <div className="hero-actions" style={{ marginTop: '30px' }}>
              <Link to="/about" className="btn btn-line">
                Read more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="num">WHAT WE OFFER</span>
              <h2>
                Six ways to
                <br />
                get after it.
              </h2>
            </div>
            <p>
              Every program is led by a certified coach and built around real
              goals &mdash; strength, endurance, weight loss, or skill.
            </p>
          </div>
        </div>
        <div className="wrap" style={{ padding: 0 }}>
          <ServicesGrid />
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="gallery sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="num">GALLERY</span>
              <h2>Inside the fam.</h2>
            </div>
            <p>
              A peek at the floor, classes, and members. See the full set on the
              gallery page.
            </p>
          </div>
          <GalleryPreview />
        </div>
      </section>

      {/* PRICING */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="num">MEMBERSHIP</span>
              <h2>Pick your plan.</h2>
            </div>
            <p>Placeholder pricing &mdash; update with your real rates and inclusions.</p>
          </div>
          <PricingGrid />
          <p className="pricing-note">
            Placeholder rates in KSh &mdash; replace with confirmed pricing and terms.
          </p>
        </div>
      </section>

      {/* LOCATION */}
      <section className="sec location">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="num">FIND US</span>
              <h2>Come see the floor.</h2>
            </div>
            <p>{contactInfo.address}</p>
          </div>
          <div className="map-embed">
            <iframe
              src={contactInfo.googleMapsEmbed}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Fit Fam Gym & Fitness Center location on Google Maps"
            />
          </div>
          <div className="location-actions">
            <a
              href={contactInfo.googleMapsDirections}
              target="_blank"
              rel="noreferrer"
              className="btn btn-solid"
            >
              Get directions
            </a>
            <Link to="/contact" className="btn btn-line">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}