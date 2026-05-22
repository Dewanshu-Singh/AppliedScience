import React from 'react';
import './InfraBanner.css';
import labBannerImg from '../assets/lab_scientist_banner.png';

export default function InfraBanner() {
  return (
    <section 
      className="infra-banner-section" 
      style={{ backgroundImage: `url(${labBannerImg})` }}
      id="infrastructure"
    >
      <div className="infra-banner-overlay"></div>
      
      <div className="infra-banner-container scroll-reveal">
        <div className="infra-glass-card">
          <div className="infra-card-accent"></div>
          <h2 className="infra-banner-title">
            World-Class Infrastructure.<br />
            <span className="text-gradient-gold">Real-World Impact.</span>
          </h2>
          <div className="infra-divider"></div>
          <p className="infra-banner-description">
            Any university can teach from a textbook. What separates SGVU is that students 
            learn inside the same caliber of infrastructure that powers India's top national 
            research institutions. Our laboratories are not showpieces — they are{' '}
            <strong className="infra-highlight">
              working research facilities funded by the Government of India
            </strong>
            , producing real scientific output with real-world applications.
          </p>
          
          <button className="infra-action-btn" onClick={() => document.getElementById('programs').scrollIntoView({ behavior: 'smooth' })}>
            Explore Labs <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
