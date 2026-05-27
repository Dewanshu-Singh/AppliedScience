import React, { useState, useEffect } from 'react';
import './CampusLife.css';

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
  const slides = [
    {
      src: '/DSC04769.jpg',
      title: 'Advanced Biotechnology Research',
      desc: 'Students conducting molecular biology profiling and hands-on gene sequencing.'
    },
    {
      src: '/DSC04842.jpg',
      title: 'Central Instrumentation Facility',
      desc: 'SGVU students working with sophisticated research grade chromatography systems.'
    },
    {
      src: '/DSC04850.jpg',
      title: 'Bio-Digital Intelligence Lab',
      desc: 'Where advanced software platforms integrate biological science with machine learning.'
    },
    {
      src: '/DSC04887.jpg',
      title: 'Cell Culture Facility',
      desc: 'Sterile environment labs equipped for mammalian tissue culture and plant cloning.'
    },
    {
      src: '/DSC04906.jpg',
      title: 'Forensics & Chemistry Analysis',
      desc: 'Students analysing physical evidence coordinates in our fingerprinting and chemistry facilities.'
    },
    {
      src: '/DSC04914.jpg',
      title: 'Academic Corridor & Ideation Space',
      desc: 'Fostering research collaboration and interdisciplinary peer dialogue.'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isHovered, slides.length]);

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="campus-section" id="campus-life">
      <div className="campus-container">
        
        {/* Top Row: Headers and Interactive Slider */}
        <div className="campus-top-row">
          <div className="campus-intro">
            <span className="campus-sub-badge">SCHOOL OF APPLIED SCIENCES</span>
            <h2 className="campus-title">Campus Life At SGVU</h2>
            <div className="campus-taglines">
              <p className="tagline-item">Where Science Meets Purpose.</p>
              <p className="tagline-item">Where Research Meets Results.</p>
            </div>
          </div>
          
          <div 
            className="campus-slider-container"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {slides.map((slide, idx) => (
              <div 
                key={idx} 
                className={`campus-slide ${idx === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${slide.src})` }}
              >
                <div className="campus-slide-overlay"></div>
                <div className="campus-slide-content">
                  <span className="campus-slide-number">0{idx + 1} / 0{slides.length}</span>
                  <h4 className="campus-slide-title">{slide.title}</h4>
                  <p className="campus-slide-desc">{slide.desc}</p>
                </div>
              </div>
            ))}
            
            <button className="slider-control prev" onClick={prevSlide} aria-label="Previous Slide">
              ←
            </button>
            <button className="slider-control next" onClick={nextSlide} aria-label="Next Slide">
              →
            </button>

            <div className="slider-dots">
              {slides.map((_, idx) => (
                <button 
                  key={idx} 
                  className={`slider-dot ${idx === currentSlide ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentSlide(idx);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Three Columns */}
        <div className="campus-bottom-grid">
          {/* Column 1: Cell Culture/Lab DSLR Image */}
          <div className="campus-col-img-wrapper">
            <img src="/new7.jpg" alt="Hands-on Laboratory Research" className="campus-grid-img" loading="lazy" />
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

          {/* Column 3: Forensic/Student DSLR Image with Vector Overlays */}
          <div className="campus-student-wrapper">
            <div className="overlay-icon-left">
              <UserSearchIcon />
            </div>
            <img src="/new8.jpg" alt="SGVU Science Student" className="campus-student-img" loading="lazy" />
            <div className="overlay-icon-right">
              <LocationStarIcon />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

