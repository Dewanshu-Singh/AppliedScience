import React, { useState, useEffect } from 'react';
import './ResearchEcosystem.css';

const BeakerIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ecosystem-icon-svg">
    <path d="M6 2h12"></path>
    <path d="M9 2v6c0 1.66-2 3-2 5a7 7 0 1 0 14 0c0-2-2-3.34-2-5V2"></path>
  </svg>
);

const ChipIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ecosystem-icon-svg">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
    <rect x="9" y="9" width="6" height="6"></rect>
    <path d="M9 1v3"></path>
    <path d="M15 1v3"></path>
    <path d="M9 20v3"></path>
    <path d="M15 20v3"></path>
    <path d="M20 9h3"></path>
    <path d="M20 15h3"></path>
    <path d="M1 9h3"></path>
    <path d="M1 15h3"></path>
  </svg>
);

const RocketIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ecosystem-icon-svg">
    <path d="M22 2s-8 1.4-12 6c-3.8 4.4-4 10-4 10s5.6-.2 10-4c4.6-4 6-12 6-12z"></path>
    <path d="M2 22s5-3 5-5-2-3-2-3-3 3-5 5z"></path>
    <circle cx="17" cy="7" r="1"></circle>
  </svg>
);

const LeafIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ecosystem-icon-svg">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-13.9.2"></path>
    <path d="M9 22V12"></path>
  </svg>
);

export default function ResearchEcosystem() {
  const [activeIdx, setActiveIdx] = useState(0);

  const cards = [
    {
      icon: <BeakerIcon />,
      title: 'Biotechnology Business Incubator',
      badge: 'DST RAJASTHAN',
      image: '/DSC04842.jpg',
      description: 'Supported by DST Rajasthan, this incubator provides infrastructure, mentorship, and funding pathways for students who want to launch their own biotech ventures while still on campus. It\'s entrepreneurship with a scientific edge.'
    },
    {
      icon: <ChipIcon />,
      title: 'High-End Advanced Instrumentation Facility',
      badge: 'INDUSTRY-GRADE EQUIPMENT',
      image: '/DSC04850.jpg',
      description: 'A sophisticated instrumentation facility with equipment relevant to targeted industries and the national R&D sector – giving students proficiency on the same tools used in CSIR labs, pharmaceutical R&D centers, and leading hospitals.'
    },
    {
      icon: <RocketIcon />,
      title: 'Entrepreneurship Cell (E-Cell)',
      badge: 'FOUNDERS PROGRAMME',
      image: '/DSC04784.jpg',
      description: 'An active cell that promotes startup culture, organizes pitch competitions, connects student entrepreneurs with mentors and investors, and nurtures the next generation of science-driven business founders.'
    },
    {
      icon: <LeafIcon />,
      title: 'Sustainability & Climate Science Research',
      badge: 'FUTURE OF GREEN TECH',
      image: '/DSC04914.jpg',
      description: 'A growing emphasis on eco-friendly materials, energy-efficient technologies, and climate-related studies ensures SGVU graduates are prepared for the global shift toward sustainable science – one of the fastest-growing employment sectors worldwide.'
    }
  ];

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % cards.length);
  };

  const prevSlide = () => {
    setActiveIdx((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % cards.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [cards.length, activeIdx]);

  return (
    <section className="eco-section" id="research-ecosystem">
      <div className="eco-container">
        
        {/* Header Block */}
        <div className="eco-header-block scroll-reveal">
          <span className="eco-badge">BEYOND THE CLASSROOM</span>
          <h2 className="eco-heading">
            Additional Infrastructure & Research Ecosystem
          </h2>
          <div className="eco-underline"></div>
        </div>

        {/* 3D Slider Container */}
        <div className="eco-slider-container scroll-reveal">
          <div className="eco-slider-track">
            {cards.map((card, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div 
                  key={idx} 
                  className={`eco-slide-card ${isActive ? 'active' : ''}`}
                >
                  <div className="eco-slide-content">
                    <div className="eco-slide-icon-wrapper">
                      {card.icon}
                    </div>
                    <span className="eco-slide-badge">{card.badge}</span>
                    <h3 className="eco-slide-title">{card.title}</h3>
                    <p className="eco-slide-description">{card.description}</p>
                  </div>
                  <div className="eco-slide-image-wrapper">
                    <img src={card.image} alt={card.title} className="eco-slide-image" loading="lazy" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Slider Controls */}
          <div className="eco-slider-controls">
            <div className="eco-slider-indicators">
              {cards.map((_, idx) => (
                <button 
                  key={idx} 
                  className={`eco-indicator-dot ${idx === activeIdx ? 'active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <div className="eco-nav-buttons">
              <button className="eco-nav-btn" onClick={prevSlide} aria-label="Previous slide">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button className="eco-nav-btn" onClick={nextSlide} aria-label="Next slide">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
