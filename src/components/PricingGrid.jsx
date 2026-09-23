import { Link } from 'react-router-dom';
import { plans } from '../data/content.js';

export default function PricingGrid() {
  return (
    <div className="pricing-grid">
      {plans.map((plan) => (
        <div className={`plan${plan.featured ? ' feat' : ''}`} key={plan.name}>
          <span className="plan-tag">{plan.tag}</span>
          <h3>{plan.name}</h3>
          <div className="plan-price">
            {plan.price}
            <span>{plan.per}</span>
          </div>
          <ul>
            {plan.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <Link
            to="/contact"
            className={`btn ${plan.featured ? 'btn-solid' : 'btn-line'}`}
          >
            Choose {plan.name}
          </Link>
        </div>
      ))}
    </div>
  );
}