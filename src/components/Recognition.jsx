import React from 'react';
import './Recognition.css';

export default function Recognition() {
  const recognitionCards = [
    {
      id: 'naac',
      gridClass: 'span-2 naac-card',
      badge: '🏆 NAAC A+',
      badgeClass: 'badge-gold',
      largeText: 'Highest Quality Accreditation',
      largeTextClass: 'text-gradient-gold',
      description: 'Top institutional grade awarded by the National Assessment & Accreditation Council, Government of India. This represents the absolute pinnacle of academic excellence and quality assurance.'
    },
    {
      id: 'nirf',
      gridClass: 'span-1',
      badge: '🛡️ NIRF',
      badgeClass: 'badge-blue',
      largeText: 'Nationally Ranked',
      largeTextClass: 'text-dark',
      description: "Listed in India's official ranking framework by the Ministry of Education."
    },
    {
      id: 'dst',
      gridClass: 'span-1',
      badge: '🔬 DST',
      badgeClass: 'badge-blue',
      largeText: 'Govt. Backed Incubator',
      largeTextClass: 'text-dark',
      description: 'Biotechnology Business supporting student & faculty startups.'
    },
    {
      id: 'anrf',
      gridClass: 'span-2 anrf-card',
      badge: '✓ ANRF',
      badgeClass: 'badge-purple',
      largeText: 'Recognized Research Institution',
      largeTextClass: 'text-gradient-purple',
      description: 'Anusandhan National Research Foundation grants for advanced scientific research. Empowering the next generation of scientists.'
    }
  ];

  return (
    <section className="recognition-section" id="about">
      <div className="recognition-container">
        
        {/* Title Block */}
        <div className="recognition-title-block scroll-reveal">
          <div className="recognition-section-badge">
            <span className="star-icon">★</span> NATIONAL RECOGNITION
          </div>
          <h2 className="recognition-heading">
            Accredited, Ranked & Funded by the<br />Government of India
          </h2>
          <p className="recognition-subtitle">
            Every program at SGVU is backed by India's top academic and research authorities — 
            so your degree carries weight wherever you go.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="recognition-bento-grid scroll-reveal">
          {recognitionCards.map((card) => (
            <div 
              key={card.id} 
              className={`bento-card ${card.gridClass}`}
            >
              <div className="bento-card-inner">
                <div className="bento-top">
                  <span className={`bento-badge ${card.badgeClass}`}>
                    {card.badge}
                  </span>
                </div>
                
                <div className="bento-content">
                  <h3 className={`bento-heading ${card.largeTextClass}`}>
                    {card.largeText}
                  </h3>
                  <p className="bento-description">
                    {card.description}
                  </p>
                </div>
              </div>
              
              {/* Decorative Background Elements */}
              <div className="bento-glow"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
