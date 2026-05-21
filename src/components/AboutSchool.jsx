import React from 'react';
import './AboutSchool.css';

const QuoteSparkleIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="quote-sparkle-svg">
    <path d="M12 3v3M12 18v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M6.34 17.66l2.12-2.12M15.54 8.46l2.12-2.12"></path>
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"></path>
  </svg>
);

export default function AboutSchool() {
  return (
    <section className="aboutschool-section" id="about-school">
      <div className="aboutschool-container">
        
        {/* Header Block */}
        <div className="aboutschool-header">
          <span className="about-label">OUR STORY</span>
          <h2 className="about-title">About the School</h2>
          <div className="about-underline"></div>
        </div>

        {/* 3-Column Cards */}
        <div className="about-cards-grid">
          <div className="about-card">
            <p className="about-card-text">
              The world's most pressing challenges — from cancer treatment to climate change, from food security to 
              renewable energy — will not be solved by scientists who think in silos. They will be solved by minds 
              trained to work across disciplines, merge laboratory precision with computational intelligence, and 
              turn fundamental research into real-world impact. That is the founding philosophy of the School of 
              Applied Sciences at Suresh Gyan Vihar University.
            </p>
          </div>

          <div className="about-card">
            <p className="about-card-text">
              Here, the boundaries between genomics, physics, chemistry, and data science are deliberately 
              dissolved. Students explore genetic research that offers solutions for hereditary disorders. They 
              engage with astrophysics that pushes the frontiers of human understanding. They develop 
              eco-friendly materials and energy-efficient technologies that address the planet's most 
              urgent sustainability challenges.
            </p>
          </div>

          <div className="about-card">
            <p className="about-card-text">
              But what truly sets this school apart is its unwavering commitment to laboratory-based, 
              hands-on training. Every student is equipped not just with theoretical knowledge, but with the 
              practical skills to navigate the dynamic, fast-evolving landscape of modern science — and to 
              lead within it.
            </p>
          </div>
        </div>

        {/* Wide Quote Card */}
        <div className="about-quote-card">
          <div className="quote-icon-container">
            <QuoteSparkleIcon />
          </div>
          <blockquote className="about-blockquote">
            "Where India's brightest scientific minds are shaped — with the infrastructure, mentorship, and national recognition to prove it."
          </blockquote>
        </div>

      </div>
    </section>
  );
}
