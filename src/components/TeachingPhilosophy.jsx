import React from 'react';
import './TeachingPhilosophy.css';

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="phil-icon-svg">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
    <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5v-15z"></path>
  </svg>
);

const StackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="phil-icon-svg">
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polygon points="2 17 12 22 22 17"></polygon>
    <polygon points="2 12 12 17 22 12"></polygon>
  </svg>
);

const FacultyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="phil-icon-svg">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="8.5" cy="7" r="4"></circle>
    <polyline points="17 11 19 13 23 9"></polyline>
  </svg>
);

const BulbIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="phil-icon-svg">
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
    <path d="M9 18h6"></path>
    <path d="M10 22h4"></path>
  </svg>
);

export default function TeachingPhilosophy() {
  const points = [
    {
      id: "dynamic",
      icon: <BookIcon />,
      title: 'Dynamic Curriculum',
      description: 'Our curriculum is not static. It is continuously updated in consultation with industry partners and research leaders to reflect the latest scientific breakthroughs, emerging technologies, and employer expectations.',
      gradient: 'card-grad-blue'
    },
    {
      id: "project",
      icon: <StackIcon />,
      title: 'Project-Based Learning',
      description: 'From their very first semester, students engage in live, hands-on projects that mirror the challenges faced by working scientists and researchers. Students design experiments, analyze real data, and build the critical thinking skills employers value most.',
      gradient: 'card-grad-purple'
    },
    {
      id: "faculty",
      icon: <FacultyIcon />,
      title: 'Experienced Faculty',
      description: 'Our faculty members are not just educators – they are active researchers leading nationally funded projects. Students learn directly from scientists who are publishing papers, securing grants, and pushing the boundaries of their fields.',
      gradient: 'card-grad-orange'
    },
    {
      id: "interdisciplinary",
      icon: <BulbIcon />,
      title: 'Interdisciplinary Approach',
      description: 'The future of science is convergent. Our programs deliberately integrate concepts across physics, chemistry, biology, biotechnology, and computational sciences – training graduates who can think across traditional boundaries.',
      gradient: 'card-grad-green'
    }
  ];

  return (
    <section className="phil-section" id="teaching-philosophy">
      <div className="phil-container">
        
        <div className="phil-split-layout">
          {/* Sticky Left Header Block */}
          <div className="phil-sticky-header scroll-reveal">
            <span className="phil-badge">TEACHING PHILOSOPHY</span>
            <h2 className="phil-heading">
              Nurturing the Next Generation of <span className="text-highlight-gold">Innovators</span>
            </h2>
            <div className="phil-underline"></div>
            
            <p className="phil-description">
              A degree is only as powerful as the learning methodology behind it. At SGVU's School of Applied Sciences, 
              every program is designed around a single principle: <strong style={{color: '#0F172A'}}>students learn best when they solve real problems, not just study them.</strong>
            </p>
          </div>

          {/* Scrolling Right Cards Grid */}
          <div className="phil-cards-scroll scroll-reveal">
            {points.map((point) => (
              <div key={point.id} className={`phil-feature-card ${point.gradient}`}>
                <div className="phil-icon-wrapper">
                  {point.icon}
                </div>
                <div className="phil-item-content">
                  <h3 className="phil-item-title">{point.title}</h3>
                  <p className="phil-item-description">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
