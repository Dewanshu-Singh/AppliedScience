import React, { useEffect, useState } from 'react';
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
import InfoPages from './components/InfoPages';
import Footer from './components/Footer';

const HASH_TO_PAGE = {
  '#fee-structure': 'fees',
  '#scholarships': 'scholarships',
  '#anti-ragging-policy': 'anti-ragging'
};

const PAGE_TO_HASH = {
  fees: '#fee-structure',
  scholarships: '#scholarships',
  'anti-ragging': '#anti-ragging-policy'
};

function App() {
  const [activePage, setActivePage] = useState(() => HASH_TO_PAGE[window.location.hash] || 'home');

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(HASH_TO_PAGE[window.location.hash] || 'home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigatePage = (pageKey) => {
    const hash = PAGE_TO_HASH[pageKey] || '';
    if (hash) {
      window.location.hash = hash;
    }
    setActivePage(pageKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId) => {
    if (window.location.hash && HASH_TO_PAGE[window.location.hash]) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setActivePage('home');
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (activePage !== 'home') return undefined;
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
  }, [activePage]);

  return (
    <>
      <Header onNavigateHome={handleNavigateHome} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {activePage === 'home' ? (
          <>
            <Hero />
            <Recognition />
            <Recruiters />
            <CampusGallery />
            <IndustryConnect />
            <Programs onNavigatePage={handleNavigatePage} />
            <BioDigitalCentre />
            <InfraBanner />
            <AdvancedLabs />
            <TeachingPhilosophy />
            <ResearchEcosystem />
            <Voices />
            <CampusLife />
            <AboutSchool />
          </>
        ) : (
          <InfoPages
            page={activePage}
            onBackHome={handleNavigateHome}
            onNavigatePage={handleNavigatePage}
          />
        )}
      </main>
      <Footer onNavigatePage={handleNavigatePage} onNavigateHome={handleNavigateHome} />
    </>
  );
}

export default App;
