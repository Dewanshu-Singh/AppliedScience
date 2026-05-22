import React from 'react';
import './Programs.css';

const getPillIcon = (type) => {
  switch (type) {
    case 'physics':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <ellipse cx="12" cy="12" rx="9" ry="3" transform="rotate(30 12 12)"></ellipse>
          <ellipse cx="12" cy="12" rx="9" ry="3" transform="rotate(-30 12 12)"></ellipse>
          <circle cx="12" cy="12" r="2.5"></circle>
        </svg>
      );
    case 'chemistry':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <path d="M6 2h12"></path>
          <path d="M9 2v6c0 1.66-2 3-2 5a7 7 0 1 0 14 0c0-2-2-3.34-2-5V2"></path>
        </svg>
      );
    case 'math':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <path d="M4 9h16"></path>
          <path d="M4 15h16"></path>
          <path d="M12 4v10"></path>
        </svg>
      );
    case 'botany':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-13.9.2"></path>
          <path d="M9 22V12"></path>
        </svg>
      );
    case 'globe':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M2 12h20"></path>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      );
    case 'zoology':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <circle cx="12" cy="14" r="4"></circle>
          <circle cx="7.5" cy="7.5" r="2"></circle>
          <circle cx="16.5" cy="7.5" r="2"></circle>
          <circle cx="4.5" cy="11" r="1.5"></circle>
          <circle cx="19.5" cy="11" r="1.5"></circle>
        </svg>
      );
    case 'dna':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <path d="M4.5 10.5C4.5 5.5 8.5 4 12 4s7.5 1.5 7.5 6.5S15.5 17 12 17s-7.5-1.5-7.5-6.5z"></path>
          <path d="M12 4v13M8.5 7.5h7M6.5 11h11M8.5 14h7"></path>
        </svg>
      );
    case 'virus':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <circle cx="12" cy="12" r="6"></circle>
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1"></path>
        </svg>
      );
    case 'clinical':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <path d="M8.5 12h7"></path>
        </svg>
      );
    case 'forensic':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
          <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1M21 16v1a2 2 0 0 1-2 2H10M12 3v16M8 6h8M3 12h6M15 12h6"></path>
        </svg>
      );
    default:
      return null;
  }
};

export default function Programs() {
  const programsData = [
    {
      title: 'B.Sc.',
      subtitle: 'MULTI-DISCIPLINARY',
      duration: '3 YEARS',
      image: '/DSC04906.jpg',
      description: 'Choose any three specializations from the eight listed below to build a foundation that matches your career goals.',
      specializations: [
        { name: 'Physics', icon: 'physics' },
        { name: 'Chemistry', icon: 'chemistry' },
        { name: 'Mathematics', icon: 'math' },
        { name: 'Botany', icon: 'botany' },
        { name: 'Geoinformatics', icon: 'globe' },
        { name: 'Zoology', icon: 'zoology' },
        { name: 'Biotechnology', icon: 'dna' },
        { name: 'Microbiology', icon: 'virus' }
      ]
    },
    {
      title: 'B.Sc. (Hons.)',
      subtitle: 'HONS. WITH RESEARCH',
      duration: '4 YEARS',
      image: '/DSC04787.jpg',
      description: 'Deep specialization with an integrated research project component. Prepare for a career in advanced research or industry.',
      specializations: [
        { name: 'Clinical Research', icon: 'clinical' },
        { name: 'Forensic Science', icon: 'forensic' },
        { name: 'Biotechnology', icon: 'dna' }
      ]
    },
    {
      title: 'M.Sc.',
      subtitle: 'MULTI-DISCIPLINARY',
      duration: '2 YEARS',
      image: '/DSC04767.jpg',
      description: 'Postgraduate research training across foundational and applied sciences. Work with expert faculty on real-world problems.',
      specializations: [
        { name: 'Physics', icon: 'physics' },
        { name: 'Forensic Science', icon: 'forensic' },
        { name: 'Mathematics', icon: 'math' },
        { name: 'Biotechnology', icon: 'dna' },
        { name: 'Microbiology', icon: 'virus' },
        { name: 'Chemistry', icon: 'chemistry' }
      ]
    }
  ];

  const handleApplyNow = (progName) => {
    const formSection = document.getElementById('apply-form-section');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('name-input');
      if (nameInput) {
        setTimeout(() => {
          nameInput.focus();
        }, 800);
      }
    }
  };

  return (
    <section className="prog-section" id="programs">
      <div className="prog-container">
        
        {/* Header Block */}
        <div className="prog-header-block scroll-reveal">
          <span className="prog-badge">WHAT WE OFFER</span>
          <h2 className="prog-heading">
            Programs Offered
          </h2>
          <div className="prog-underline"></div>
          <p className="prog-subheading">
            Undergraduate to postgraduate pathways across the applied sciences — choose specializations that match the careers you want to build.
          </p>
        </div>

        {/* Horizontal Image Cards Layout */}
        <div className="prog-stack">
          {programsData.map((prog, index) => {
            const isReverse = index % 2 !== 0;
            return (
              <div key={index} className={`prog-horizontal-card scroll-reveal ${isReverse ? 'reverse' : ''}`}>
                
                <div className="prog-card-image-wrapper">
                  <img src={prog.image} alt={prog.title} className="prog-card-image" loading="lazy" />
                  <div className="prog-duration-badge-overlay">
                    {prog.duration}
                  </div>
                </div>

                <div className="prog-card-content">
                  <div className="prog-card-header">
                    <div>
                      <span className="prog-card-subtitle">{prog.subtitle}</span>
                      <h3 className="prog-card-title">{prog.title}</h3>
                    </div>
                  </div>

                  <p className="prog-description">{prog.description}</p>
                  
                  <div className="specs-section">
                    <h4 className="specs-heading">AVAILABLE SPECIALIZATIONS</h4>
                    <div className="specs-pill-grid">
                      {prog.specializations.map((spec, sIdx) => (
                        <div key={sIdx} className="spec-pill">
                          {getPillIcon(spec.icon)}
                          <span className="spec-pill-text">{spec.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="prog-card-footer">
                    <span className="specs-count">
                      {prog.specializations.length} specializations
                    </span>
                    <button 
                      className="prog-apply-btn"
                      onClick={() => handleApplyNow(prog.title)}
                    >
                      Apply Now <span className="apply-arrow">→</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
