import React, { useState } from 'react';
import './Header.css';

export default function Header() {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* SGVU Logo */}
        <a href="/" className="logo-link" aria-label="SGVU Home">
          <img src="/sgvu-logo.png" alt="Suresh Gyan Vihar University Logo" className="logo-img" />
        </a>

        {/* Desktop Nav Links */}
        <nav className={`nav-menu ${menuActive ? 'active' : ''}`}>
          <a href="#about-school" className="nav-link" onClick={() => setMenuActive(false)}>About</a>
          <a href="#programs" className="nav-link" onClick={() => setMenuActive(false)}>Programs</a>
          <a href="#infrastructure" className="nav-link" onClick={() => setMenuActive(false)}>Infrastructure</a>
          <a href="#placements" className="nav-link" onClick={() => setMenuActive(false)}>Placements</a>
          <a href="#contact" className="nav-link" onClick={() => setMenuActive(false)}>Contact</a>
          
          {/* Mobile view Action Button */}
          <button className="btn-apply-mobile" onClick={() => {
            setMenuActive(false);
            document.getElementById('apply-form-section')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Apply Now
          </button>
        </nav>

        {/* Apply Now Button (Desktop) */}
        <div className="nav-actions">
          <button 
            className="btn-apply"
            onClick={() => document.getElementById('apply-form-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Apply Now
          </button>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button 
            className={`hamburger ${menuActive ? 'toggle' : ''}`} 
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={menuActive}
          >
            <span className="bar1"></span>
            <span className="bar2"></span>
            <span className="bar3"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
