import React from 'react';
import './IndustryConnect.css';

const BriefcaseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="connect-icon-svg">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

const IndustryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="connect-icon-svg">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const LectureIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="connect-icon-svg">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const LinkageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="connect-icon-svg">
    <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path>
  </svg>
);

export default function IndustryConnect() {
  const cards = [
    {
      icon: <BriefcaseIcon />,
      title: 'Internships & Live Projects',
      description: 'Students gain direct industry exposure through structured internship programs and live project collaborations with our corporate partners — building their portfolios before they even graduate.'
    },
    {
      icon: <IndustryIcon />,
      title: 'Industry Visits',
      description: 'Regular visits to pharmaceutical plants, research facilities, and R&D centers ensure students understand real-world operations, quality standards, and professional expectations firsthand.'
    },
    {
      icon: <LectureIcon />,
      title: 'Guest Lectures & Masterclasses',
      description: "Leading scientists, industry executives, and research directors regularly deliver lectures on campus — giving students access to perspectives and networks they won't find in any textbook."
    },
    {
      icon: <LinkageIcon />,
      title: 'Academia-Industry Linkage',
      description: 'Strong institutional partnerships with top employers ensure a continuous pipeline of opportunities — from internships and project collaborations to pre-placement offers and campus recruitment drives.'
    }
  ];

  return (
    <section className="connect-section" id="industry-connect">
      <div className="connect-container">
        
        {/* Title Header */}
        <div className="connect-title-block">
          <h2 className="connect-heading">
            Industry Connect — How We Bridge Campus to Career
          </h2>
          <div className="connect-underline"></div>
        </div>

        {/* 2x2 Grid */}
        <div className="connect-grid">
          {cards.map((card, i) => (
            <div key={i} className="connect-card">
              <div className="connect-icon-wrapper">
                {card.icon}
              </div>
              <div className="connect-card-content">
                <h3 className="connect-card-title">{card.title}</h3>
                <p className="connect-card-description">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
