import React from 'react';
import './AdvancedLabs.css';

export default function AdvancedLabs() {
  const labCategories = [
    {
      id: "bio",
      title: "BioSciences & Culture",
      icon: "🧬",
      items: ['Animal Cell Culture Lab', 'Plant Tissue Culture Lab'],
      gradient: "grad-green"
    },
    {
      id: "nano",
      title: "Nanotech & Chemistry",
      icon: "🔬",
      items: ['Nano Technology Lab', 'Toxicology & Chemistry'],
      gradient: "grad-blue"
    },
    {
      id: "forensics",
      title: "Cyber & DNA Forensics",
      icon: "🔍",
      items: ['DNA Forensics Lab', 'Cyber Forensics Lab'],
      gradient: "grad-purple"
    },
    {
      id: "materials",
      title: "Materials & Bioinfo",
      icon: "⚛️",
      items: ['Material Science Lab', 'Bioinformatics Lab'],
      gradient: "grad-orange"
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
                <div className={`bento-lab-icon ${cat.gradient}`}>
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

      </div>
    </section>
  );
}
