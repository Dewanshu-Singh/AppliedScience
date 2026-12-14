import React from 'react';
import './BioDigitalCentre.css';

const AIStarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="yellow-star-svg">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const BrainAIIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="brain-ai-svg">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.9 1"></path>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.9 1"></path>
    <path d="M12 4h4.5M12 8h6M12 12h5.5M12 16h4.5M12 4H7.5M12 8H6M12 12H6.5M12 16H7.5"></path>
  </svg>
);

const SparklesIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="sparkle-icon">
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="outline-check-svg">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const getLabIcon = (type) => {
  switch (type) {
    case 'computing':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lab-icon-svg">
          <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.9 1M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.9 1"></path>
        </svg>
      );
    case 'apple':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lab-icon-svg">
          <path d="M12 20.33c-.74 0-1.46-.22-2.14-.66-.69-.44-1.29-.66-1.81-.66-.54 0-1.19.23-1.95.7-.76.47-1.42.7-1.97.7-.72 0-1.44-.39-2.16-1.17C1.25 17.48.89 15.35.89 12.87c0-2.11.53-3.78 1.58-5a4.28 4.28 0 0 1 3.28-1.57c.72 0 1.51.27 2.37.81.86.54 1.43.81 1.7.81.24 0 .79-.27 1.65-.81.86-.54 1.62-.81 2.29-.81a4.25 4.25 0 0 1 3.26 1.56c.72.84 1.13 1.94 1.23 3.3a4.07 4.07 0 0 0-2.3 3.65c0 1.34.46 2.45 1.38 3.32.92.87 2.01 1.32 3.28 1.35-.1.59-.39 1.25-.87 1.98-.48.73-.97 1.29-1.47 1.68-.74.57-1.48.86-2.22.86zm-.05-14.77c0-1.07.38-2.02 1.14-2.84a3.84 3.84 0 0 1 2.87-1.28c.03.11.05.27.05.47 0 1.05-.38 2-1.14 2.86a3.9 3.9 0 0 1-2.92 1.35v-.56z"></path>
        </svg>
      );
    case 'servers':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lab-icon-svg">
          <rect x="2" y="2" width="20" height="6" rx="1"></rect>
          <rect x="2" y="9" width="20" height="6" rx="1"></rect>
          <rect x="2" y="16" width="20" height="6" rx="1"></rect>
          <path d="M6 5h.01M6 12h.01M6 19h.01M18 5h.01M18 12h.01M18 19h.01"></path>
        </svg>
      );
    case 'genomics':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lab-icon-svg">
          <path d="M4.5 10.5C4.5 5.5 8.5 4 12 4s7.5 1.5 7.5 6.5S15.5 17 12 17s-7.5-1.5-7.5-6.5z"></path>
          <path d="M12 4v13M8.5 7.5h7M6.5 11h11M8.5 14h7"></path>
        </svg>
      );
    case 'compbio':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lab-icon-svg">
          <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path>
        </svg>
      );
    case 'cif':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lab-icon-svg">
          <circle cx="12" cy="5" r="3"></circle>
          <circle cx="5" cy="19" r="3"></circle>
          <circle cx="19" cy="19" r="3"></circle>
          <path d="M5 16l5-8M19 16l-5-8M8 19h8"></path>
        </svg>
      );
    default:
      return null;
  }
};

export default function BioDigitalCentre() {
  const handleCTAApply = () => {
    const formSec = document.getElementById('apply-form-section');
    if (formSec) {
      formSec.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const nameInp = document.getElementById('name-input');
        if (nameInp) nameInp.focus();
      }, 800);
    }
  };

  const programs = [
    {
      degree: 'B.Sc.',
      major: 'Bioinformatics (with AI)',
      duration: '3 YEARS',
      description: 'Foundations in molecular biology, programming, and AI for biological data.',
      eligibility: '10+2 (PCB / PCM / Biotechnology / Computer Science) from a recognized board',
      fee: 'As per SGVU Admission Brochure',
      points: [
        'Computational Drug Design',
        'Programming (Python, R)',
        'Data Analytics & Visualization',
        'AI & Machine Learning',
        'Genomics & Proteomics'
      ],
      outcome: 'Outcome: Industry-ready graduates skilled in biological data analysis and AI applications.'
    },
    {
      degree: 'M.Sc.',
      major: 'Bioinformatics (with AI)',
      duration: '2 YEARS',
      description: 'Advanced computational biology, deep learning and structural bioinformatics.',
      eligibility: 'B.Sc. / B.Tech. in Life Sciences, Biotechnology, CS or Allied Sciences',
      fee: 'As per SGVU Admission Brochure',
      points: [
        'Advanced Bioinformatics & Computational Biology',
        'Deep Learning in Life Sciences',
        'Big Data Analytics in Healthcare',
        'Structural Bioinformatics & Drug Design',
        'Research Methodology & Dissertation'
      ],
      outcome: 'Outcome: Skilled professionals ready for research, PhD, and high-end industry roles.'
    }
  ];

  const labs = [
    {
      title: 'AI & Bioinformatics Computing Lab',
      desc: 'HPC systems, advanced bioinformatics software, ML/DL platforms.',
      icon: 'computing'
    },
    {
      title: 'Apple iMac Digital Innovation Lab',
      desc: 'High-end iMacs for data visualization & creative analytical computing.',
      icon: 'apple'
    },
    {
      title: 'AI Infrastructure Facility',
      desc: 'GPU compute for deep learning, cloud AI platforms, big data tooling.',
      icon: 'servers'
    },
    {
      title: 'Genomics & Molecular Biology Lab',
      desc: 'DNA/RNA analysis, PCR, electrophoresis, sequencing, hands-on training.',
      icon: 'genomics'
    },
    {
      title: 'Computational Biology & Data Science Lab',
      desc: 'Statistical modeling in R/Python with real-time bioinformatics pipelines.',
      icon: 'compbio'
    },
    {
      title: 'Central Instrumentation Facility (CIF)',
      desc: 'Smart classrooms, cloud computing & a digital library with global journals.',
      icon: 'cif'
    }
  ];

  const careers = [
    'Bioinformatics Analyst',
    'Data Scientist (Healthcare & Genomics)',
    'Computational Biologist',
    'AI Specialist in Life Sciences',
    'Clinical Data Analyst',
    'Research Scientist'
  ];

  return (
    <section className="biodigital-section" id="bio-digital">
      <div className="biodigital-container">
        
        {/* Top Header Block */}
        <div className="biodigital-header-block">
          <div className="bd-header-top-row">
            <div className="bd-header-title-container">
              <div className="bd-header-left-badge-row">
                <span className="bd-flagship-badge">
                  <SparklesIcon />
                  NEW • FLAGSHIP CENTRE
                </span>
              </div>
              <div className="bd-header-text-layout">
                <div className="bd-title-icon-wrapper">
                  <BrainAIIcon />
                </div>
                <div className="bd-titles">
                  <h2 className="bd-main-title">
                    Centre of Generative Biology with Shodh AI
                  </h2>
                  <h3 className="bd-subtitle">
                    From sequence to solution: AI-designed biology for real-world problems.
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <p className="bd-section-description">
            A cutting-edge academic and research hub integrating Biology, AI, and Data Science. The Centre prepares next-generation 
            professionals for careers in bioinformatics, healthcare analytics, genomics, drug discovery, and AI-driven biological 
            research — with strong emphasis on innovation, interdisciplinary learning, and industry collaboration.
          </p>
        </div>

        {/* Flagship Programs */}
        <div className="bd-sub-section">
          <h4 className="bd-sub-label">FLAGSHIP PROGRAMS</h4>
          <div className="bd-programs-grid">
            {programs.map((prog, idx) => (
              <div key={idx} className="bd-program-card">
                <div className="bd-card-header">
                  <div className="bd-card-header-titles">
                    <span className="bd-card-degree">{prog.degree}</span>
                    <span className="bd-card-major">{prog.major}</span>
                  </div>
                  <span className="bd-card-duration-badge">{prog.duration}</span>
                </div>
                
                <div className="bd-card-body">
                  <p className="bd-card-description">{prog.description}</p>
                  
                  <ul className="bd-card-bullets">
                    {prog.points.map((pt, pIdx) => (
                      <li key={pIdx} className="bd-bullet-item">
                        <CheckIcon />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bd-card-meta-strip">
                    <div className="bd-meta-item">
                      <span className="bd-meta-label">Eligibility:</span>
                      <span className="bd-meta-value">{prog.eligibility}</span>
                    </div>
                    <div className="bd-meta-item">
                      <span className="bd-meta-label">Fee Structure:</span>
                      <span className="bd-meta-value">{prog.fee}</span>
                    </div>
                  </div>

                  <div className="bd-card-outcome-panel">
                    <p className="bd-outcome-text">{prog.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* State of the Art Labs */}
        <div className="bd-sub-section">
          <h4 className="bd-sub-label">STATE-OF-THE-ART LABS & INFRASTRUCTURE</h4>

          {/* Apple Lab Banner Tile */}
          <div className="bd-apple-lab-banner">
            <div className="bd-apple-banner-overlay"></div>
            <div className="bd-apple-banner-content">
              <div className="bd-apple-banner-badge">DEDICATED COMPUTATIONAL HUB</div>
              <h3 className="bd-apple-banner-title">Apple Lab — Digital Innovation &amp; AI Biology Studio</h3>
              <p className="bd-apple-banner-desc">
                Equipped with high-performance Apple iMac workstations for generative biology modeling,
                protein structure visualization, deep learning workflows, and interactive genomic analytics.
              </p>
            </div>
            <div className="bd-apple-banner-pill">Apple iMac Fleet • AI &amp; Bio-Design</div>
          </div>

          <div className="bd-labs-grid">
            {labs.map((lab, idx) => (
              <div key={idx} className="bd-lab-card">
                <div className="bd-lab-icon-container">
                  {getLabIcon(lab.icon)}
                </div>
                <div className="bd-lab-details">
                  <h5 className="bd-lab-title">{lab.title}</h5>
                  <p className="bd-lab-desc">{lab.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career & Why Choose Us Footer split */}
        <div className="bd-footer-layout">
          {/* Left Column: Career Opportunities */}
          <div className="bd-careers-container">
            <h4 className="bd-sub-label">CAREER OPPORTUNITIES</h4>
            <h3 className="bd-careers-heading">Where our Bio-Digital graduates work</h3>
            <div className="bd-pills-wrap">
              {careers.map((role, idx) => (
                <div key={idx} className="bd-career-pill">
                  {role}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Why Choose Us Card */}
          <div className="bd-whyus-card">
            <span className="bd-whyus-badge">WHY CHOOSE US</span>
            <ul className="bd-whyus-list">
              <li className="bd-whyus-item">
                <AIStarIcon />
                <span>Biology + AI + Data Science, by design</span>
              </li>
              <li className="bd-whyus-item">
                <AIStarIcon />
                <span>Apple Lab & dedicated AI infrastructure</span>
              </li>
              <li className="bd-whyus-item">
                <AIStarIcon />
                <span>Real-world industry exposure</span>
              </li>
              <li className="bd-whyus-item">
                <AIStarIcon />
                <span>Strong research ecosystem</span>
              </li>
            </ul>

            <button className="bd-whyus-cta-btn" onClick={handleCTAApply}>
              Join the Future of Biology
              <span className="bd-cta-arrow">→</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
