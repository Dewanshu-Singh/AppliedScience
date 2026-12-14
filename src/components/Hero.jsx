import React, { useEffect, useState } from 'react';
import './Hero.css';

const backgroundImages = [
  '/for poster (1).jpg',
  '/IMG_0071.JPG',
  '/DSC02968.JPG'
];

export default function Hero() {
  const [currentBg, setCurrentBg] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgroundImages.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const handleDownload = (e) => {
    e.preventDefault();
    if (isDownloading) return;
    
    setIsDownloading(true);
    
    // Trigger download programmatically
    const link = document.createElement('a');
    link.href = "/4P - School of Applied Sciences (1).pdf";
    link.download = "SGVU_School_of_Applied_Sciences_Brochure.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Revert button state after 3 seconds
    setTimeout(() => {
      setIsDownloading(false);
    }, 3000);
  };
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = "https://widgets.in6.nopaperforms.com/emwgts.js";
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="hero-section">
      {/* Background Slider */}
      <div className="hero-slider-bg">
        {backgroundImages.map((img, index) => (
          <div 
            key={index} 
            className={`hero-slide ${index === currentBg ? 'active' : ''}`}
            style={{ backgroundImage: `url("${img}")` }}
          />
        ))}
        {/* Overlay */}
        <div className="hero-slider-overlay"></div>
      </div>

      <div className="hero-container">
        
        {/* Left Column: Info Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-highlight">Global Placements</span>
            <span className="badge-divider">•</span>
            <span className="badge-highlight">Industry Leadership</span>
            <span className="badge-divider">•</span>
            <span className="badge-text">Your Career Starts Here</span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-primary">School of</span><br />
            <span className="title-accent">Applied Sciences</span>
          </h1>

          <p className="hero-tagline">Decode Life. Design the Future.</p>

          <div className="hero-description">
            <p>
              The next medical breakthrough could begin with a gene, a line of code, or you. At SGVU&apos;s
              School of Applied Sciences, explore Biotechnology and AI-powered Bioinformatics through
              hands-on work in genomics, drug discovery and data science.
            </p>
            <p>
              Start with a B.Sc. or specialize with an M.Sc., and prepare for high-growth, rewarding
              careers in biopharma, healthcare analytics, genomics and research.
            </p>
            <p className="hero-closing-line">
              <strong>Your future in science starts here.</strong>
            </p>
          </div>
          
          <div className="hero-actions">
            <button 
              className="btn-primary-cta"
              onClick={() => {
                const formSection = document.getElementById('apply-form-section');
                if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Apply Now 
              <span className="arrow-icon">→</span>
            </button>
            
            <a 
              href="/4P - School of Applied Sciences (1).pdf" 
              onClick={handleDownload}
              className={`btn-secondary-cta ${isDownloading ? 'downloading' : ''}`}
            >
              {isDownloading ? (
                <svg className="spinner-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="download-icon">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              )}
              {isDownloading ? "Downloading..." : "Download Brochure"}
            </a>
          </div>

          <div className="hero-stats-row">
            <div className="hero-stat-card">
              <div className="stat-glow"></div>
              <span className="stat-number">₹50M+</span>
              <span className="stat-label">Govt. Research Funding</span>
            </div>
            <div className="hero-stat-card">
              <div className="stat-glow"></div>
              <span className="stat-number">50+</span>
              <span className="stat-label">Global Recruiters</span>
            </div>
            <div className="hero-stat-card">
              <div className="stat-glow"></div>
              <span className="stat-number">15+</span>
              <span className="stat-label">Advanced Research Labs</span>
            </div>
          </div>
        </div>

        {/* Right Column: Admissions Card Form */}
        <div className="hero-form-wrapper" id="apply-form-section">
          <div className="form-header-floating">
            <span className="form-status-badge">ADMISSIONS OPEN 2027–28</span>
            <h2 className="form-title-floating">APPLY NOW</h2>
          </div>
          
          <div className="hero-form-card" style={{ padding: '16px' }}>
            <div 
              className="npf_wgts" 
              data-height="700px" 
              data-w="63014c9af89082d65ea61777a0bafbfc"
            ></div>
          </div>
        </div>

      </div>
    </section>
  );
}
