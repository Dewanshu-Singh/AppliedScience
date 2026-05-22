import React from 'react';
import './Recruiters.css';

export default function Recruiters() {
  const pharmaLogos = [
    'biocon-logo-png_seeklogo-360879.webp',
    'Sun-Pharma-Logo-Vector.webp',
    'cipla2.webp',
    'Abbott-logo-500x286.webp',
    'lupin.png',
    'mankind.webp',
    'zydus.webp',
    'dr-reddys.webp',
    'patanjali.webp',
    'cadila.webp',
    'intas.webp',
    'Windlas.webp',
    'ozone.webp',
    'eppendorf.webp',
    'spinco.webp'
  ];

  const researchLogos = [
    'drdo.webp',
    'barc.webp',
    'CSIR-Logo.webp',
    'deaprtment of science and technology.webp',
    'tifr-logo-blue.webp',
    'ncl.webp',
    'indian institute of science education and research.webp',
    'niper.webp',
    'regional center of biotechnology.png',
    'npcil.webp',
    'CSIR-Logo (1).webp',
    'Npl.webp',
    'food corporation of india.webp'
  ];

  const bottomItems = [
    { type: 'img', src: 'indian institue of technology.webp' },
    { type: 'img', src: 'Nit.webp' },
    { type: 'img', src: 'iiser.png' },
    { type: 'img', src: 'CSIR-Logo (1).webp' },
    { type: 'text', text: 'CENTRAL UNIVERSITIES' },
    { type: 'text', text: 'STATE UNIVERSITIES' },
    { type: 'text', text: 'DEEMED UNIVERSITIES' },
    { type: 'text', text: 'BIOPHARMACEUTICALS' },
    { type: 'text', text: 'NUTRACEUTICALS' },
    { type: 'text', text: 'FOOD TECHNOLOGY INDUSTRY' },
    { type: 'text', text: 'AGRICULTURAL SCIENCES' },
    { type: 'img', src: 'jbbiotech.png' }
  ];

  return (
    <section className="recruiters-section" id="placements">
      <div className="recruiters-container">
        
        {/* Title */}
        <div className="recruiters-title-block scroll-reveal">
          <span className="recruiters-label">GLOBAL PLACEMENTS</span>
          <h2 className="recruiters-heading">Our Top Recruiters</h2>
          <p className="recruiters-subtitle">Partnering with industry leaders to launch exceptional careers.</p>
          <div className="title-underline"></div>
        </div>

        {/* Categories Container */}
        <div className="recruiters-content scroll-reveal">
          
          {/* Pharma & Industry */}
          <div className="recruiter-category">
            <h3 className="category-title">Pharma &amp; Industry</h3>
            <div className="premium-logos-grid">
              {pharmaLogos.map((logo, idx) => (
                <div className="premium-logo-card" key={idx}>
                  <img src={`/${logo}`} alt="Pharma Company Logo" loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          {/* Research Institutes */}
          <div className="recruiter-category">
            <h3 className="category-title">Research Institutes</h3>
            <div className="premium-logos-grid">
              {researchLogos.map((logo, idx) => (
                <div className="premium-logo-card" key={idx}>
                  <img src={`/${logo}`} alt="Research Institute Logo" loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          {/* Top Universities & Sectors */}
          <div className="recruiter-category">
            <h3 className="category-title">Top Universities &amp; Target Sectors</h3>
            <div className="premium-logos-grid bottom-sectors-grid">
              {bottomItems.map((item, idx) => (
                <div className={item.type === 'text' ? 'premium-text-card' : 'premium-logo-card'} key={idx}>
                  {item.type === 'img' ? (
                    <img src={`/${item.src}`} alt="Institution Logo" loading="lazy" />
                  ) : (
                    <span>{item.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Placements Spotlight Showcase */}
          <div className="recruiter-category">
            <h3 className="category-title">Placements Spotlight</h3>
            <div className="spotlight-cards-grid">
              <div className="spotlight-3d-card">
                <img src="/placements_1.png" alt="Placement Record Highlight 1" loading="lazy" />
                <div className="spotlight-badge">Corporate Placements</div>
              </div>
              <div className="spotlight-3d-card">
                <img src="/placements_2.png" alt="Placement Record Highlight 2" loading="lazy" />
                <div className="spotlight-badge">Research Internships</div>
              </div>
              <div className="spotlight-3d-card">
                <img src="/placements_3.png" alt="Placement Record Highlight 3" loading="lazy" />
                <div className="spotlight-badge">Global Alumni Network</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
