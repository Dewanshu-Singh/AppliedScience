import React from 'react';
import './Footer.css';


// Vector icons for social media
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

// Vector icons for contact details
const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

export default function Footer({ onNavigatePage, onNavigateHome }) {
  const handleScrollToApply = () => {
    if (onNavigateHome) {
      onNavigateHome('apply-form-section');
      return;
    }
    const formSection = document.getElementById('apply-form-section');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const nameInput = document.getElementById('name-input');
        if (nameInput) nameInput.focus();
      }, 800);
    }
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    if (targetId === 'apply-form-section') {
      handleScrollToApply();
    } else if (onNavigateHome) {
      onNavigateHome(targetId);
    } else {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handlePageLinkClick = (e, pageKey) => {
    e.preventDefault();
    if (onNavigatePage) {
      onNavigatePage(pageKey);
    }
  };

  return (
    <footer className="footer-wrapper">
      
      {/* 1. Pre-Footer Banner Section */}
      <div className="pre-footer-banner">
        <div className="pre-footer-overlay"></div>
        <div className="pre-footer-container">
          <div className="pre-footer-left">
            <h2 className="pre-footer-title">Your Future in Science Starts Here.</h2>
            <p className="pre-footer-subtitle">Admissions Open — Apply Now for 2027–28</p>
            <button className="pre-footer-cta-btn" onClick={handleScrollToApply}>
              Apply Now <span className="arrow-span">→</span>
            </button>
          </div>
          
          <div className="pre-footer-right">
            <h3 className="pre-footer-uni-title">
              Suresh Gyan Vihar University — Shaping Future Scientists & Innovators
            </h3>
            <div className="pre-footer-contact-details">
              <div className="pf-detail-item">
                <span className="pf-label">Email:</span>
                <a href="mailto:admissions@mygyanvihar.com" className="pf-value">admissions@mygyanvihar.com</a>
              </div>
              <div className="pf-detail-item">
                <span className="pf-label">Call:</span>
                <span className="pf-value">83066 94440</span>
              </div>
              <div className="pf-detail-item">
                <span className="pf-label">Website:</span>
                <span className="pf-value">www.gyanvihar.org</span>
              </div>
              <div className="pf-detail-item">
                <span className="pf-label">Address:</span>
                <span className="pf-value">Mahal Road, Jagatpura, Jaipur (Raj.) India — 302017</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Footer links layout */}
      <div className="main-footer" id="contact">
        <div className="main-footer-container">
          
          {/* Column 1: Logo & Info */}
          <div className="footer-col-branding">
            <div className="footer-logo">
              <img src="/sgvu-logo.png" alt="Suresh Gyan Vihar University Logo" className="footer-logo-img" />
            </div>
            <p className="footer-branding-desc">
              Suresh Gyan Vihar University is a private university established under a Rajasthan State Act
              located in Jaipur, Rajasthan, India. Accredited by NAAC with an &apos;A+&apos; Grade.
            </p>
            <div className="footer-socials">
              <a href="https://www.linkedin.com/school/sgvu/" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href="https://www.instagram.com/sureshgyanvihar.university?igsh=MWE3N2QydmtrejQwMg==" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://www.facebook.com/sureshgyanviharuniversityjaipur/" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="https://youtube.com/@sgvuyoutube?si=dto88ilpXgf20pax" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="YouTube">
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col-links">
            <h4 className="footer-col-title">Quick Links</h4>
            <div className="footer-col-underline"></div>
            <ul className="footer-links-list">
              <li>
                <a href="#apply-form-section" onClick={(e) => handleLinkClick(e, 'apply-form-section')}>
                  Admission Procedure
                </a>
              </li>
              <li>
                <a href="#fee-structure" onClick={(e) => handlePageLinkClick(e, 'fees')}>
                  Course Fee Structure
                </a>
              </li>
              <li>
                <a href="#scholarships" onClick={(e) => handlePageLinkClick(e, 'scholarships')}>
                  Scholarship Details
                </a>
              </li>
              <li>
                <a href="#placements" onClick={(e) => handleLinkClick(e, 'placements')}>
                  Placements Cell
                </a>
              </li>
              <li>
                <a href="#anti-ragging-policy" onClick={(e) => handlePageLinkClick(e, 'anti-ragging')}>
                  Anti-Ragging Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="footer-col-links">
            <h4 className="footer-col-title">Contact Info</h4>
            <div className="footer-col-underline"></div>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <div className="contact-icon-wrapper">
                  <MapPinIcon />
                </div>
                <span className="contact-text">
                  Mahal Rd, Jagatpura, Jaipur, Rajasthan 302017
                </span>
              </li>
              <li className="footer-contact-item">
                <div className="contact-icon-wrapper">
                  <PhoneIcon />
                </div>
                <span className="contact-text">83066 94440</span>
              </li>
              <li className="footer-contact-item">
                <div className="contact-icon-wrapper">
                  <MailIcon />
                </div>
                <a href="mailto:admissions@mygyanvihar.com" className="contact-text">admissions@mygyanvihar.com</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Admissions Help Card */}
          <div className="footer-col-help">
            <div className="footer-help-card">
              <h4 className="help-card-title">Admissions Help</h4>
              <div className="help-card-underline"></div>
              <p className="help-card-desc">
                Speak with our admissions team for B.Sc. and M.Sc. programs 2027–28.
              </p>
              <div className="help-card-phone">Call: 83066 94440</div>
              <button className="help-card-cta-btn" onClick={handleScrollToApply}>
                Apply Now <span className="arrow-span">→</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 3. Bottom copyright bar */}
      <div className="copyright-bar">
        <div className="copyright-container">
          <span className="copyright-left">
            © 2027 Suresh Gyan Vihar University. All Rights Reserved.
          </span>
          <span className="copyright-right">
            Accredited with NAAC 'A+' Grade · NIRF Ranked University
          </span>
        </div>
      </div>

    </footer>
  );
}
