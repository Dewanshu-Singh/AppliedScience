import React from 'react';
import './AdvancedLabs.css';

const DnaIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 10.5C4.5 5.5 8.5 4 12 4s7.5 1.5 7.5 6.5S15.5 17 12 17s-7.5-1.5-7.5-6.5z"></path>
    <path d="M12 4v13M8.5 7.5h7M6.5 11h11M8.5 14h7"></path>
  </svg>
);

const MicroscopeIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18h8"></path>
    <path d="M3 22h18"></path>
    <path d="M14 22a7 7 0 1 0 0-14h-1"></path>
    <path d="M9 14h2"></path>
    <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"></path>
    <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"></path>
  </svg>
);

const MagnifyIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const AtomIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"></ellipse>
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"></ellipse>
  </svg>
);

export default function AdvancedLabs() {
  const labCategories = [
    {
      id: "bio",
      title: "BioSciences & Culture",
      icon: <DnaIcon />,
      items: ['Biotechnology Lab', 'Microbiology Lab', 'Animal Cell Culture Lab', 'Plant Tissue Culture Lab'],
      gradient: "grad-green"
    },
    {
      id: "nano",
      title: "Instrumentation & Chemistry",
      icon: <MicroscopeIcon />,
      items: ['Advanced Instrumentation Lab', 'Nano Technology Lab', 'Toxicology & Chemistry'],
      gradient: "grad-blue"
    },
    {
      id: "forensics",
      title: "Cyber & DNA Forensics",
      icon: <MagnifyIcon />,
      items: ['DNA Forensics Lab', 'Cyber Forensics Lab'],
      gradient: "grad-purple"
    },
    {
      id: "materials",
      title: "Materials & Bioinfo",
      icon: <AtomIcon />,
      items: ['Material Science Lab', 'Bioinformatics Lab'],
      gradient: "grad-orange"
    }
  ];

  const featuredLabVisuals = [
    {
      title: 'Biotechnology Lab',
      image: '/DSC04769.jpg',
      caption: 'Fluorescence imaging, molecular cloning, PCR amplification, and genetic analysis.'
    },
    {
      title: 'Bioinformatics Lab',
      image: '/DSC04767.jpg',
      caption: 'Computational sequence modeling, biological databases, and AI-driven analytics.'
    },
    {
      title: 'Microbiology Lab',
      image: '/DSC04787.jpg',
      caption: 'Sterile microbial culturing, B.O.D. incubators, and diagnostic assay workstations.'
    },
    {
      title: 'Advanced Instrumentation Lab',
      image: '/DSC04753.jpg',
      caption: 'Biospectrometry, gradient thermal cyclers, chromatography, and analytical systems.'
    }
  ];

  return (
    <section className="advanced-labs-section" id="advanced-labs">
      <div className="advanced-labs-container">
        
        {/* Header Block */}
        <div className="labs-header-block scroll-reveal">
          <div className="labs-badge">RESEARCH HUB</div>
          <h2 className="labs-heading">
            State-of-the-Art <span className="text-gradient">Laboratories</span>
          </h2>
          <p className="labs-subheading">
            Designed to foster cutting-edge interdisciplinary research in life sciences, nanotechnology, forensics, AI, and material science — giving our students an unmatched competitive edge.
          </p>
        </div>

        {/* Bento Layout */}
        <div className="labs-bento-layout scroll-reveal">
          
          {/* Left Grid: Lab Categories */}
          <div className="labs-bento-grid">
            {labCategories.map((cat) => (
              <div key={cat.id} className="bento-lab-card">
                <div className="bento-lab-icon">
                  {cat.icon}
                </div>
                <div className="bento-lab-content">
                  <h3 className="bento-lab-title">{cat.title}</h3>
                  <ul className="bento-lab-list">
                    {cat.items.map((item, idx) => (
                      <li key={idx}><span className="bullet">•</span> {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Why It Matters & Funding */}
          <div className="labs-bento-panel">
            <div className="bento-panel-inner">
              <span className="panel-tag">WHY IT MATTERS</span>
              <p className="panel-text">
                While most students across India study cancer biology from textbooks, SGVU students work with <strong>live cancer cell lines</strong>. This hands-on research transforms resumes and opens doors to top-tier organizations worldwide.
              </p>
              
              <div className="funding-showcase">
                <div className="funding-content">
                  <div className="funding-amount">₹50 Million</div>
                  <div className="funding-label">GOVT. OF INDIA FUNDING</div>
                  <p className="funding-desc">
                    ANRF, DBT, DSIR & DST direct central investment in campus research.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Abstract Decorative blobs */}
            <div className="bento-blob blob-1"></div>
            <div className="bento-blob blob-2"></div>
          </div>

        </div>

        {/* Dedicated Visual Showcase for Core Laboratories */}
        <div className="labs-visual-grid scroll-reveal">
          {featuredLabVisuals.map((lab) => (
            <div key={lab.title} className="lab-visual-card">
              <div className="lab-visual-img-wrap">
                <img src={lab.image} alt={lab.title} className="lab-visual-img" loading="lazy" />
                <div className="lab-visual-overlay"></div>
              </div>
              <div className="lab-visual-body">
                <h3 className="lab-visual-title">{lab.title}</h3>
                <p className="lab-visual-caption">{lab.caption}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
