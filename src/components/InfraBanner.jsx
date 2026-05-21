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
      <div className="infra-banner-container">
        <h2 className="infra-banner-title">
          World-Class Infrastructure.<br />
          Real-World Impact.
        </h2>
        <p className="infra-banner-description">
          Any university can teach from a textbook. What separates SGVU is that students 
          learn inside the same caliber of infrastructure that powers India's top national 
          research institutions. Our laboratories are not showpieces — they are{' '}
          <strong className="infra-highlight">
            working research facilities funded by the Government of India
          </strong>
          , producing real scientific output with real-world applications.
        </p>
      </div>
    </section>
  );
}
