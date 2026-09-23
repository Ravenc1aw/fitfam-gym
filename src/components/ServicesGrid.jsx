import { Link } from 'react-router-dom';
import { services } from '../data/content.js';

export default function ServicesGrid() {
  return (
    <div className="services-grid">
      {services.map((svc) => (
        <Link
          to="/contact"
          state={{ program: svc.title }}
          className="svc"
          key={svc.mark}
          style={{ backgroundImage: `url('${svc.image}')` }}
        >
          <div className="svc-overlay" aria-hidden="true" />
          <div className="svc-content">
            <span className="svc-mark">{svc.mark}</span>
            <div>
              <h3>{svc.title}</h3>
              <p>{svc.body}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}