import React, { useState, useEffect } from 'react';
import './CampusGallery.css';

export default function CampusGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const images = [
    { src: '/new1.jpg', title: 'Campus Environment' },
    { src: '/new2.jpg', title: 'Interactive Learning' },
    { src: '/new3.jpg', title: 'Student Community' },
    { src: '/new4.jpg', title: 'Global Recognition' },
    { src: '/new5.jpg', title: 'Advanced Research Facilities' },
    { src: '/new6.jpg', title: 'Vibrant Campus Life' },
    { src: '/new7.jpg', title: 'State-of-the-art Infrastructure' },
    { src: '/new8.jpg', title: 'Modern Learning Spaces' },
    { src: '/new9.JPG', title: 'Academic Excellence' },
    { src: '/new11.jpg', title: 'Interactive Classrooms' },
    { src: '/new12.jpg', title: 'Innovation Centers' },
    { src: '/new13.jpg', title: 'Government Funded Programs' }
  ];

  useEffect(() => {
    // Auto-advance the slider every 4.5 seconds
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4500);
    
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="campus-gallery-section">
      <div className="gallery-header scroll-reveal">
        <span className="gallery-badge">CAMPUS LIFE</span>
        <h2 className="gallery-title">Experience Our Campus</h2>
      </div>
      
      <div className="carousel-container scroll-reveal">
        {images.map((img, index) => (
          <div 
            key={index} 
            className={`carousel-slide ${index === activeIndex ? 'active' : ''}`}
          >
            <div className="carousel-image-wrapper">
              <img src={img.src} alt={img.title} loading="lazy" />
              <div className="carousel-overlay"></div>
            </div>
          </div>
        ))}
        
        {/* Navigation Indicators */}
        <div className="carousel-indicators">
          {images.map((_, index) => (
            <button 
              key={index} 
              className={`indicator-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
