import React, { useState } from 'react';
import './Header.css';

export default function Header({ onNavigateHome }) {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleNavClick = (e, sectionId) => {
    setMenuActive(false);
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(sectionId);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* SGVU Logo & Accreditations */}
        <div className="header-brand-group">
          <a
            href="#top"
            className="logo-link"
            aria-label="SGVU Home"
            onClick={(e) => handleNavClick(e)}
          >
            <img src="/sgvu-logo.png" alt="Suresh Gyan Vihar University Logo" className="logo-img" />
          </a>
          <div className="header-accreditations" aria-label="University Accreditations and Rankings">
            <span className="accred-slot accred-slot-naac">
              <img src="/naac a pluss.png" alt="NAAC Grade A+" className="accred-logo accred-naac" />
            </span>
            <span className="accred-slot accred-slot-nirf">
              <img src="/nrf k LGO.png" alt="NIRF Ranked" className="accred-logo accred-nirf" />
            </span>
            <span className="accred-slot accred-slot-qs">
              <img src="/QSranking1.png" alt="QS World University Rankings Asia 2027" className="accred-logo accred-qs" />
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className={`nav-menu ${menuActive ? 'active' : ''}`}>
          <a href="#about-school" className="nav-link" onClick={(e) => handleNavClick(e, 'about-school')}>About</a>
          <a href="#programs" className="nav-link" onClick={(e) => handleNavClick(e, 'programs')}>Programs</a>
          <a href="#infrastructure" className="nav-link" onClick={(e) => handleNavClick(e, 'infrastructure')}>Infrastructure</a>
          <a href="#placements" className="nav-link" onClick={(e) => handleNavClick(e, 'placements')}>Placements</a>
          <a href="#contact" className="nav-link" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
          
          {/* Mobile view Action Button */}
          <button className="btn-apply-mobile" onClick={(e) => handleNavClick(e, 'apply-form-section')}>
            Apply Now
          </button>
        </nav>

        {/* Apply Now Button (Desktop) */}
        <div className="nav-actions">
          <button 
            className="btn-apply"
            onClick={(e) => handleNavClick(e, 'apply-form-section')}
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
