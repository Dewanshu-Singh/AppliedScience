import React from 'react';
import './AboutSchool.css';
import cellCultureImg from '../assets/campus_life_incubator.png';

const QuoteSparkleIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="quote-sparkle-svg">
    <path d="M12 3v3M12 18v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M6.34 17.66l2.12-2.12M15.54 8.46l2.12-2.12"></path>
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"></path>
  </svg>
);

export default function AboutSchool() {
  return (
    <section className="aboutschool-section" id="about-school">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/new11.jpg"
        className="aboutschool-video-bg"
      >
        <source src="/DJI_20251221130906_0019_D_Proxy%20(1)%20(1).mp4" type="video/mp4" />
      </video>
      
      {/* Light Overlay to keep text readable */}
      <div className="aboutschool-overlay"></div>

      <div className="aboutschool-container">
        
        <div className="about-split-layout">
          
          {/* Left Side: Images */}
          <div className="about-images-wrapper scroll-reveal">
            <img src={cellCultureImg} alt="Cell Line Culture Incubator Facility" className="about-main-image" loading="lazy" />
            <img src="/DSC04784.jpg" alt="Cell Culture and Microbiology Research" className="about-secondary-image" loading="lazy" />
            
            <div className="about-experience-badge">
              <span className="years">20+</span>
              <span className="text">Years of<br/>Excellence</span>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="about-content-wrapper scroll-reveal">
            
            <div className="aboutschool-header-left">
              <span className="about-label">OUR STORY</span>
              <h2 className="about-title">About the School</h2>
              <div className="about-underline"></div>
            </div>

            <div className="about-text-content">
              <p className="about-lead-text">
                The world's most pressing challenges — from cancer treatment to climate change, from food security to renewable energy — will not be solved by scientists who think in silos.
              </p>
              <p>
                Here, the boundaries between genomics, physics, chemistry, and data science are deliberately dissolved. Students explore genetic research that offers solutions for hereditary disorders and engage with astrophysics that pushes the frontiers of human understanding.
              </p>
              <p>
                What truly sets this school apart is its unwavering commitment to laboratory-based, hands-on training. Every student is equipped not just with theoretical knowledge, but with the practical skills to navigate and lead the dynamic landscape of modern science.
              </p>
            </div>

            {/* Inline Quote Block */}
            <div className="about-quote-inline">
              <div className="quote-icon-container">
                <QuoteSparkleIcon />
              </div>
              <blockquote className="about-blockquote">
                "Where India's brightest scientific minds are shaped — with the infrastructure, mentorship, and national recognition to prove it."
              </blockquote>
            </div>

          </div>
          
        </div>

      </div>
    </section>
  );
}
