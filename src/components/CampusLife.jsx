import React from 'react';
import './CampusLife.css';
import centrifugeImg from '../assets/campus_life_centrifuge.png';
import incubatorImg from '../assets/campus_life_incubator.png';
import studentImg from '../assets/campus_life_student.png';

// Custom icons overlaying the student image
const UserSearchIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="overlay-svg-left">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <circle cx="19" cy="11" r="2"></circle>
    <path d="M19 15v1M19 19h.01M22 15a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3z"></path>
  </svg>
);

const LocationStarIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="overlay-svg-right">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <polygon points="12 6 13.5 9 16.5 9.5 14.25 11.75 14.85 14.85 12 13.25 9.15 14.85 9.75 11.75 7.5 9.5 10.5 9"></polygon>
  </svg>
);

export default function CampusLife() {
  return (
    <section className="campus-section" id="campus-life">
      <div className="campus-container">
        
        {/* Top Row: Headers and Centrifuge Image */}
        <div className="campus-top-row">
          <div className="campus-intro">
            <span className="campus-sub-badge">SCHOOL OF APPLIED SCIENCES</span>
            <h2 className="campus-title">Campus Life At SGVU</h2>
            <div className="campus-taglines">
              <p className="tagline-item">Where Science Meets Purpose.</p>
              <p className="tagline-item">Where Research Meets Results.</p>
            </div>
          </div>
          
          <div className="campus-large-image-wrapper">
            <img src={centrifugeImg} alt="Centrifuge Lab Operation at SGVU" className="campus-large-img" />
          </div>
        </div>

        {/* Bottom Row: Three Columns */}
        <div className="campus-bottom-grid">
          {/* Column 1: Laboratory Incubator/Machine Image */}
          <div className="campus-col-img-wrapper">
            <img src={incubatorImg} alt="Hands-on Laboratory Research" className="campus-grid-img" />
          </div>

          {/* Column 2: White Info Card */}
          <div className="campus-info-card">
            <p className="campus-info-text">
              At SGVU's School of Applied Sciences, we don't just teach science — we{' '}
              <strong className="campus-highlight">
                immerse students in government-funded, industry-grade research from Day One
              </strong>
              . The result is a new generation of scientists who graduate job-ready, research-trained, and career-confident.
            </p>
          </div>

          {/* Column 3: Student Image with Vector Overlays */}
          <div className="campus-student-wrapper">
            <div className="overlay-icon-left">
              <UserSearchIcon />
            </div>
            <img src={studentImg} alt="SGVU Science Student" className="campus-student-img" />
            <div className="overlay-icon-right">
              <LocationStarIcon />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
