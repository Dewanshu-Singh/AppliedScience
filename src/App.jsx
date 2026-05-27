import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Recognition from './components/Recognition';
import Recruiters from './components/Recruiters';
import CampusGallery from './components/CampusGallery';
import IndustryConnect from './components/IndustryConnect';
import InfraBanner from './components/InfraBanner';
import AdvancedLabs from './components/AdvancedLabs';
import ResearchEcosystem from './components/ResearchEcosystem';
import TeachingPhilosophy from './components/TeachingPhilosophy';
import Voices from './components/Voices';
import Programs from './components/Programs';
import BioDigitalCentre from './components/BioDigitalCentre';
import CampusLife from './components/CampusLife';
import AboutSchool from './components/AboutSchool';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Select elements that should animate on scroll
    const selectorsToReveal = [
      '.hero-container > div',
      '.recognition-card',
      '.recruiter-box',
      '.logos-grid',
      '.sectors-row',
      '.ic-card',
      '.lab-card',
      '.research-stat',
      '.philosophy-card',
      '.voices-card',
      '.prog-card',
      '.bd-program-card',
      '.cl-activity-card',
      '.about-card',
      '.about-quote-card',
      '.footer-col-branding',
      '.footer-col-links',
      '.footer-col-help',
      '.section-title',
      '.section-subtitle'
    ];
    
    // Add base class dynamically
    selectorsToReveal.forEach(selector => {
      document.querySelectorAll(selector).forEach(el => {
        el.classList.add('scroll-reveal');
      });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { 
      threshold: 0.05, 
      rootMargin: "0px 0px -10px 0px" 
    });

    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Header />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Hero />
        <Recognition />
        <Recruiters />
        <CampusGallery />
        <IndustryConnect />
        <Programs />
        <BioDigitalCentre />
        <InfraBanner />
        <AdvancedLabs />
        <TeachingPhilosophy />
        <ResearchEcosystem />
        <Voices />
        <CampusLife />
        <AboutSchool />
      </main>
      <Footer />
    </>
  );
}

export default App;
