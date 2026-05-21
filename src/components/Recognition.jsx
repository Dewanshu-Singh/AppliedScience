import React from 'react';
import './Recognition.css';

export default function Recognition() {
  const recognitionCards = [
    {
      id: 'naac',
      badge: '🏆 NAAC',
      badgeClass: 'badge-blue',
      largeText: 'A+',
      largeTextClass: 'text-blue',
      heading: 'Highest Quality Accreditation',
      description: 'Top institutional grade awarded by the National Assessment & Accreditation Council, Govt. of India.'
    },
    {
      id: 'nirf',
      badge: '🛡️ NIRF',
      badgeClass: 'badge-blue',
      largeText: 'Ranked',
      largeTextClass: 'text-blue',
      heading: 'Nationally Ranked University',
      description: "Listed in India's official ranking framework by the Ministry of Education."
    },
    {
      id: 'dst',
      badge: '🔬 DST',
      badgeClass: 'badge-blue',
      largeText: 'Incubator',
      largeTextClass: 'text-blue',
      heading: 'On-Campus Biotech Incubator',
      description: 'Govt-backed Biotechnology Business supporting student & faculty startups.'
    },
    {
      id: 'anrf',
      badge: '✓ ANRF',
      badgeClass: 'badge-blue',
      largeText: 'Funded',
      largeTextClass: 'text-blue',
      heading: 'Recognized Research Institution',
      description: 'Anusandhan National Research Foundation grants for advanced scientific research.'
    }
  ];

  return (
    <section className="recognition-section" id="about">
      <div className="recognition-container">
        
        {/* Title Block */}
        <div className="recognition-title-block">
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

        {/* Cards Row Grid */}
        <div className="recognition-grid">
          {recognitionCards.map((card) => (
            <div 
              key={card.id} 
              className="recognition-card"
            >
              <div className="card-top-row">
                <span className={`card-badge ${card.badgeClass}`}>
                  {card.badge}
                </span>
              </div>
              
              <div className={`card-large-text ${card.largeTextClass}`}>
                {card.largeText}
              </div>
              
              <h3 className="card-heading">
                {card.heading}
              </h3>
              
              <p className="card-description">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
