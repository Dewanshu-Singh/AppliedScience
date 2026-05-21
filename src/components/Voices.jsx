import React from 'react';
import './Voices.css';

export default function Voices() {
  const youtubeLinks = [
    "https://www.youtube.com/embed/J8qQDT20xnU?si=66xEOqiexj3H9lXN",
    "https://www.youtube.com/embed/UtCRSqb1czg?si=doxv2bjHRAMBmZSD",
    "https://www.youtube.com/embed/l6YoeB57CIE?si=UtMPEET3kFgwWk6K"
  ];

  return (
    <section className="voices-section" id="voices">
      <div className="voices-container">
        
        {/* Header Block */}
        <div className="voices-header-block">
          <span className="voices-badge">VOICES OF SGVU</span>
          <h2 className="voices-heading">
            Hear it from our students & faculty
          </h2>
          <div className="voices-underline"></div>
          <p className="voices-subheading">
            Real stories from the people building careers and research at the School of Applied Sciences.
          </p>
        </div>

        {/* YouTube Videos Grid */}
        <div className="voices-grid">
          {youtubeLinks.map((url, idx) => (
            <div key={idx} className="youtube-card scroll-reveal">
              <iframe 
                src={url} 
                title={`SGVU Video ${idx + 1}`} 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                className="youtube-iframe"
              ></iframe>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
