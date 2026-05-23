import React, { useState } from 'react';
import './Recruiters.css';

export default function Recruiters() {
  const [activeTab, setActiveTab] = useState('pharma');

  const pharmaLogos = [
    'biocon-logo-png_seeklogo-360879.webp',
    'Sun-Pharma-Logo-Vector.webp',
    'cipla3.webp',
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

  const tabs = [
    { id: 'pharma', label: 'Pharma & Industry' },
    { id: 'research', label: 'Research Institutes' },
    { id: 'sectors', label: 'Universities & Sectors' }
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

        {/* Tabbed Interface */}
        <div className="recruiters-tabs-wrapper scroll-reveal">
          
          <div className="recruiters-tabs-header">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                className={`recruiter-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="recruiters-tab-content">
            {activeTab === 'pharma' && (
              <div className="tab-pane fade-in">
                <div className="tabbed-logos-grid">
                  {pharmaLogos.map((logo, idx) => (
                    <div className="tabbed-logo-card" key={idx}>
                      <img 
                        src={`/${logo}`} 
                        alt="Pharma Logo" 
                        loading="lazy" 
                        style={logo === 'dr-reddys.webp' ? { transform: 'scale(1.3)' } : {}}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'research' && (
              <div className="tab-pane fade-in">
                <div className="tabbed-logos-grid">
                  {researchLogos.map((logo, idx) => (
                    <div className="tabbed-logo-card" key={idx}>
                      <img src={`/${logo}`} alt="Research Logo" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'sectors' && (
              <div className="tab-pane fade-in">
                <div className="tabbed-logos-grid sectors-grid">
                  {bottomItems.map((item, idx) => (
                    <div className={`tabbed-logo-card ${item.type === 'text' ? 'text-card' : ''}`} key={idx}>
                      {item.type === 'img' ? (
                        <img src={`/${item.src}`} alt="Institution Logo" loading="lazy" />
                      ) : (
                        <span>{item.text}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
