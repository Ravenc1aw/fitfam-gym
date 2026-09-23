import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { contactInfo, services } from '../data/content.js';
import WhatsAppIcon from '../components/WhatsAppIcon.jsx';
import InstagramIcon from '../components/icons/InstagramIcon.jsx';
import FacebookIcon from '../components/icons/FacebookIcon.jsx';

export default function Contact() {
  const location = useLocation();
  const preselected = location.state?.program ?? '';

  const [form, setForm] = useState({
    name: '',
    program: preselected,
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const program = form.program || 'a program';
    const message = `Hi FIT FAM! My name is ${form.name} and I'm interested in ${program}. Could you share more details?`;

    const url = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="contact sec" id="contact">
      <div className="wrap contact-grid">
        <div>
          <span className="num">GET IN TOUCH</span>
          <h2
            style={{
              fontSize: 'clamp(34px,4.5vw,52px)',
              marginBottom: '10px',
            }}
          >
            Come train with us.
          </h2>
          <div className="info-row">
            <b>Address</b>
            <span>{contactInfo.address}</span>
          </div>
          <div className="info-row">
            <b>Phone</b>
            <span>{contactInfo.phone}</span>
          </div>
          <div className="info-row">
            <b>Email</b>
            <span>{contactInfo.email}</span>
          </div>
          <div className="info-row">
            <b>Hours</b>
            <ul className="hours-list">
              {contactInfo.hoursByDay.map((h) => (
                <li key={h.day}>
                  <span>{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="info-row">
            <b>Location</b>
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
            <a
              href={contactInfo.googleMapsDirections}
              target="_blank"
              rel="noreferrer"
              className="btn btn-line map-directions"
            >
              Get directions
            </a>
          </div>
          <div className="social-row">
            {contactInfo.socials.map((s) => (
                <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                target="_blank"
                rel="noreferrer"
                >
                {s.name === 'Instagram' && <InstagramIcon />}
                {s.name === 'Facebook' && <FacebookIcon />}
                </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              placeholder="Jane Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="program">Program you&apos;re interested in</label>
            <select
              id="program"
              value={form.program}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a program…</option>
              {services.map((svc) => (
                <option key={svc.mark} value={svc.title}>
                  {svc.title}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-whatsapp">
            <WhatsAppIcon />
            Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}