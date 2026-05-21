import React from 'react';
import './AdvancedLabs.css';

export default function AdvancedLabs() {
  const labs = [
    {
      num: 1,
      names: ['Animal Cell Culture Lab', 'Plant Tissue Culture Lab']
    },
    {
      num: 2,
      names: ['Nano Technology & Nano Medicine', 'Toxicology & Chemistry Lab']
    },
    {
      num: 3,
      names: ['DNA Forensics', 'Cyber Forensics Lab']
    },
    {
      num: 4,
      names: ['Material Science Lab', 'Bioinformatics Lab']
    },
    {
      num: 5,
      names: ['Biochemistry Lab', 'Immunology Lab']
    },
    {
      num: 6,
      names: ['Questioned Document Lab', 'Fingerprint Lab']
    }
  ];

  return (
    <section className="labs-section" id="advanced-labs">
      <div className="labs-container">
        
        {/* Header Block */}
        <div className="labs-header-block">
          <h2 className="labs-heading">
            State-of-the-art advanced research and<br />innovation laboratories.
          </h2>
          <p className="labs-subheading">
            Laboratories designed to foster cutting-edge interdisciplinary research in life sciences, 
            nanotechnology, forensics, AI, and material science — an infrastructure that gives our 
            students a competitive edge few universities can match.
          </p>
        </div>

        {/* Core Layout Split */}
        <div className="labs-content-layout">
          
          {/* Left Column: 3x2 Grid */}
          <div className="labs-grid-container">
            <div className="labs-grid">
              {labs.map((lab) => (
                <div key={lab.num} className="lab-card">
                  <div className="lab-number-circle">
                    {lab.num}
                  </div>
                  <div className="lab-names-wrapper">
                    {lab.names.map((name, idx) => (
                      <div key={idx} className="lab-name-item">
                        {name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Why It Matters Panel */}
          <div className="labs-panel-container">
            <div className="labs-panel-card">
              <div className="panel-badge-wrapper">
                <span className="panel-badge">WHY IT MATTERS</span>
              </div>
              
              <p className="panel-description">
                While most B.Sc. and M.Sc. students across India study cancer biology from textbooks, 
                SGVU students work with live cancer cell lines. This is the kind of hands-on research 
                experience that transforms a graduate's resume — and opens doors to top-tier research 
                organizations, pharmaceutical companies, and postgraduate programs worldwide.
              </p>
              
              {/* Inner Funding Box */}
              <div className="panel-funding-box">
                <div className="funding-amount">₹50 Million</div>
                <div className="funding-tag">GOVT. OF INDIA RESEARCH FUNDING</div>
                <p className="funding-description">
                  ANRF, DBT, DSIR & DST direct central government investment in campus research infrastructure.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
