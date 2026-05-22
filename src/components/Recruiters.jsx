import React from 'react';
import './Recruiters.css';

export default function Recruiters() {
  const pharmaLogos = [
    'biocon-logo-png_seeklogo-360879.webp',
    'Sun-Pharma-Logo-Vector.webp',
    'cipla.webp',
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
          <span className="recruiters-label">PLACEMENTS</span>
          <h2 className="recruiters-heading">Our Top Recruiters</h2>
          <div className="title-underline"></div>
        </div>

        {/* Top Split Containers */}
        <div className="recruiters-grid-top scroll-reveal">
          
          {/* Pharma & Industry Box */}
          <div className="recruiter-box">
            <span className="box-title">PHARMA &amp; INDUSTRY</span>
            <div className="logos-grid pharma-grid">
              {pharmaLogos.map((logo, idx) => (
                <div className="logo-item" key={idx}>
                  <img src={`/${logo}`} alt="Pharma Company Logo" />
                </div>
              ))}
            </div>
          </div>

          {/* Research Institutes Box */}
          <div className="recruiter-box">
            <span className="box-title">RESEARCH INSTITUTES</span>
            <div className="logos-grid research-grid">
              {researchLogos.map((logo, idx) => (
                <div className="logo-item" key={idx}>
                  <img src={`/${logo}`} alt="Research Institute Logo" />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Full-Width Container */}
        <div className="recruiter-box recruiters-bottom-box scroll-reveal">
          <div className="logos-grid bottom-grid">
            {bottomItems.map((item, idx) => (
              <div className={item.type === 'text' ? 'logo-text-item' : 'logo-item'} key={idx}>
                {item.type === 'img' ? (
                  <img src={`/${item.src}`} alt="Institution Logo" />
                ) : (
                  <span>{item.text}</span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
