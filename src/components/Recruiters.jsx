import React from 'react';
import './Recruiters.css';

export default function Recruiters() {
  return (
    <section className="recruiters-section" id="placements">
      <div className="recruiters-container">
        
        {/* Title */}
        <div className="recruiters-title-block scroll-reveal">
          <span className="recruiters-label">PLACEMENTS</span>
          <h2 className="recruiters-heading">Our Top Recruiters</h2>
          <div className="title-underline"></div>
        </div>

        {/* Top Split Containers */}
        <div className="recruiters-grid-top scroll-reveal">
          
          {/* Pharma & Industry Box */}
          <div className="recruiter-box">
            <span className="box-title">PHARMA & INDUSTRY</span>
            <img src="/placements_1.png" alt="Pharmaceutical Companies" className="placement-image" />
          </div>

          {/* Research Institutes Box */}
          <div className="recruiter-box">
            <span className="box-title">RESEARCH INSTITUTES</span>
            <img src="/placements_2.png" alt="Research Institutes" className="placement-image" />
          </div>

        </div>

        {/* Bottom Full-Width Container */}
        <div className="recruiter-box recruiters-bottom-box scroll-reveal">
          <img src="/placements_3.png" alt="Universities & Institutes" className="placement-image" />
        </div>

      </div>
    </section>
  );
}
