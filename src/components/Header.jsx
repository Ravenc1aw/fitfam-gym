import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navItems } from '../data/content.js';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header>
      <nav>
        {/* Hamburger on the left (mobile only) */}
        <button
          type="button"
          className={`nav-toggle${menuOpen ? ' open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Logo */}
        <Link to="/" className="logo-mark" aria-label="FIT FAM Gym home">
          <img
            src="/images/logo.png"
            alt=""
            width="58"
            height="58"
            className="logo-img logo-img--large"
          />
          <div className="logo-text">
            FIT FAM
            <br />
            <span>GYM &amp; FITNESS</span>
          </div>
        </Link>

        {/* Nav links (drawer on mobile) */}
        <div className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          {/* Close button — visible only on mobile, inside the drawer */}
          <button
            type="button"
            className="nav-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <span></span>
            <span></span>
          </button>

          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Right side: Join Now on desktop, Contact Us on mobile */}
        <Link to="/membership" className="nav-cta nav-cta--desktop">
          Join Now
        </Link>
        <Link to="/contact" className="nav-cta nav-cta--mobile">
          Contact Us
        </Link>
      </nav>
    </header>
  );
}