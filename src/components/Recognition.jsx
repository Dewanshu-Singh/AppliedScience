import React from 'react';
import './Recognition.css';

const NaacIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="recognition-icon-svg">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
    <path d="M4 22h16"></path>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
  </svg>
);

const NirfIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="recognition-icon-svg">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const DstIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="recognition-icon-svg">
    <path d="M9 14h2"></path>
    <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"></path>
    <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"></path>
    <path d="M14 22a7 7 0 1 0 0-14h-1"></path>
    <path d="M6 18h8"></path>
    <path d="M3 22h18"></path>
  </svg>
);

const AnrfIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="recognition-icon-svg">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9 12l2 2 4-4"></path>
  </svg>
);

export default function Recognition() {
  const recognitionCards = [
    {
      id: 'naac',
      icon: <NaacIcon />,
      gridClass: 'span-2 naac-card',
      badge: 'NAAC A+',
      badgeClass: 'badge-gold',
      largeText: 'Highest Quality Accreditation',
      largeTextClass: 'text-gradient-gold',
      description: 'Top institutional grade awarded by the National Assessment & Accreditation Council, Government of India. This represents the absolute pinnacle of academic excellence and quality assurance.'
    },
    {
      id: 'nirf',
      icon: <NirfIcon />,
      gridClass: 'span-1',
      badge: 'NIRF',
      badgeClass: 'badge-blue',
      largeText: 'Nationally Ranked',
      largeTextClass: 'text-dark',
      description: "Listed in India's official ranking framework by the Ministry of Education."
    },
    {
      id: 'dst',
      icon: <DstIcon />,
      gridClass: 'span-1',
      badge: 'DST',
      badgeClass: 'badge-blue',
      largeText: 'Govt. Backed Incubator',
      largeTextClass: 'text-dark',
      description: 'Biotechnology Business supporting student & faculty startups.'
    },
    {
      id: 'anrf',
      icon: <AnrfIcon />,
      gridClass: 'span-2 anrf-card',
      badge: null,
      badgeClass: 'badge-purple',
      largeText: 'Recognized Research Institution',
      largeTextClass: 'text-gradient-purple',
      agencies: [
        { code: 'ANRF', full: 'Anusandhan National Research Foundation', logo: '/ANRF.png' },
        { code: 'DSIR', full: 'Dept. of Scientific & Industrial Research', logo: '/DSIR logo.png' },
        { code: 'DBT', full: 'Dept. of Biotechnology, Govt. of India', logo: '/dbt.png' }
      ],
      description: 'Supported by ANRF, DSIR, and DBT grants for advanced scientific research, empowering the next generation of scientists.'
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
                  <div className="recognition-icon-wrapper">
                    {card.icon}
                  </div>
                  {card.badge && (
                    <span className={`bento-badge ${card.badgeClass}`}>
                      {card.badge}
                    </span>
                  )}
                </div>
                
                <div className="bento-content">
                  <h3 className={`bento-heading ${card.largeTextClass}`}>
                    {card.largeText}
                  </h3>
                  {card.agencies && (
                    <div className="bento-agencies-logos">
                      {card.agencies.map((agency) => (
                        <div key={agency.code} className="bento-agency-logo-card" title={agency.full}>
                          <img src={agency.logo} alt={agency.full} className={`agency-logo-img agency-logo-${agency.code.toLowerCase()}`} loading="lazy" />
                        </div>
                      ))}
                    </div>
                  )}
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
