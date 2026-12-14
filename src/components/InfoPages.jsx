import React from 'react';
import './InfoPages.css';

export default function InfoPages({ page, onBackHome, onNavigatePage }) {
  const handleApplyRedirect = () => {
    onBackHome('apply-form-section');
  };

  if (page === 'fees') {
    const feeRows = [
      {
        program: 'B.Sc. (Multi-Disciplinary)',
        duration: '3 Years',
        eligibility: '10+2 (PCB / PCM) from a recognized board',
        feeStatus: 'As per SGVU 2027–28 Admission Brochure'
      },
      {
        program: 'B.Sc. Hons / Hons With Research',
        duration: '4 Years',
        eligibility: '10+2 (PCB / PCM) from a recognized board',
        feeStatus: 'As per SGVU 2027–28 Admission Brochure'
      },
      {
        program: 'B.Sc. Bioinformatics (with AI) — Centre of Generative Biology',
        duration: '3 Years',
        eligibility: '10+2 (PCB / PCM / Biotechnology / CS)',
        feeStatus: 'As per SGVU 2027–28 Admission Brochure'
      },
      {
        program: 'M.Sc. (Applied Sciences & Clinical Embryology)',
        duration: '2 Years',
        eligibility: 'B.Sc. in relevant Science stream from a recognized university',
        feeStatus: 'As per SGVU 2027–28 Admission Brochure'
      },
      {
        program: 'M.Sc. Bioinformatics (with AI) — Centre of Generative Biology',
        duration: '2 Years',
        eligibility: 'B.Sc. / B.Tech. in Life Sciences, CS or Allied Sciences',
        feeStatus: 'As per SGVU 2027–28 Admission Brochure'
      }
    ];

    return (
      <section className="info-page-section">
        <div className="info-page-container">
          <button type="button" className="info-back-btn" onClick={() => onBackHome()}>
            ← Back to School of Applied Sciences
          </button>

          <div className="info-page-header">
            <span className="info-page-badge">FEE STRUCTURE 2027–28</span>
            <h1 className="info-page-title">Course Fee Structure &amp; Eligibility</h1>
            <p className="info-page-subtitle">
              Program-wise duration, eligibility requirements, and brochure-aligned fee details for
              the School of Applied Sciences, Suresh Gyan Vihar University.
            </p>
          </div>

          <div className="info-table-card">
            <table className="info-fee-table">
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Duration</th>
                  <th>Eligibility</th>
                  <th>Tuition Fee</th>
                </tr>
              </thead>
              <tbody>
                {feeRows.map((row) => (
                  <tr key={row.program}>
                    <td className="fee-prog-name">{row.program}</td>
                    <td>{row.duration}</td>
                    <td>{row.eligibility}</td>
                    <td className="fee-highlight">{row.feeStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="info-callout-box">
            <h3>Need the Official Fee &amp; Hostel Breakup?</h3>
            <p>
              For exact semester-wise tuition, laboratory, caution deposit, and hostel fee schedules
              from the 2027–28 Admission Brochure, connect with our Admissions Office at{' '}
              <a href="mailto:admissions@mygyanvihar.com">admissions@mygyanvihar.com</a> or call{' '}
              <a href="tel:8306694440">83066 94440</a>.
            </p>
            <div className="info-cta-row">
              <button type="button" className="info-primary-btn" onClick={handleApplyRedirect}>
                Apply Now &amp; Request Brochure →
              </button>
              <button type="button" className="info-secondary-btn" onClick={() => onNavigatePage('scholarships')}>
                Explore Scholarships
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (page === 'scholarships') {
    const scholarships = [
      {
        title: 'Academic Merit Scholarship',
        tag: 'MERIT BASED',
        desc: 'Awarded to incoming B.Sc. and M.Sc. students based on qualifying examination percentage (10+2 / Graduation) as per university scholarship norms.'
      },
      {
        title: 'Research & Innovation Fellowship Support',
        tag: 'RESEARCH EXCELLENCE',
        desc: 'Opportunities for B.Sc. Hons With Research and M.Sc. scholars engaged in ANRF, DST, DBT, and DSIR funded campus projects.'
      },
      {
        title: 'SGVU Alumni & Early Admission Concessions',
        tag: 'UNIVERSITY SCHEMES',
        desc: 'Special fee concessions for SGVU graduates continuing to postgraduate programs, alongside applicable state and national scholarship portals.'
      },
      {
        title: 'Sports & Co-Curricular Scholarships',
        tag: 'TALENT RECOGNITION',
        desc: 'Recognizes state and national-level achievers in sports, NCC, and recognized academic competitions.'
      }
    ];

    return (
      <section className="info-page-section">
        <div className="info-page-container">
          <button type="button" className="info-back-btn" onClick={() => onBackHome()}>
            ← Back to School of Applied Sciences
          </button>

          <div className="info-page-header">
            <span className="info-page-badge">FINANCIAL AID &amp; MERIT AWARDS</span>
            <h1 className="info-page-title">Scholarship Details</h1>
            <p className="info-page-subtitle">
              Supporting meritorious students in Biotechnology, Bioinformatics with AI, Forensic
              Sciences, Microbiology, and Allied Sciences for Admissions 2027–28.
            </p>
          </div>

          <div className="info-cards-grid">
            {scholarships.map((item) => (
              <div key={item.title} className="info-detail-card">
                <span className="info-card-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="info-callout-box">
            <h3>Check Your Scholarship Eligibility</h3>
            <p>
              Submit an enquiry or write to{' '}
              <a href="mailto:admissions@mygyanvihar.com">admissions@mygyanvihar.com</a> with your
              10+2 or graduation transcripts to confirm exact scholarship slabs for 2027–28.
            </p>
            <div className="info-cta-row">
              <button type="button" className="info-primary-btn" onClick={handleApplyRedirect}>
                Apply for Admission &amp; Scholarship →
              </button>
              <button type="button" className="info-secondary-btn" onClick={() => onNavigatePage('fees')}>
                View Fee Structure
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="info-page-section">
      <div className="info-page-container">
        <button type="button" className="info-back-btn" onClick={() => onBackHome()}>
          ← Back to School of Applied Sciences
        </button>

        <div className="info-page-header">
          <span className="info-page-badge">CAMPUS SAFETY &amp; UGC COMPLIANCE</span>
          <h1 className="info-page-title">Anti-Ragging Policy</h1>
          <p className="info-page-subtitle">
            Suresh Gyan Vihar University enforces a strict zero-tolerance policy against ragging in
            accordance with UGC Regulations on Curbing the Menace of Ragging in Higher Educational
            Institutions.
          </p>
        </div>

        <div className="info-cards-grid">
          <div className="info-detail-card">
            <span className="info-card-tag">ZERO TOLERANCE</span>
            <h3>Prohibition of Ragging</h3>
            <p>
              Any act of physical or mental harassment, teasing, intimidation, or abuse on campus,
              in hostels, or in university transport is strictly prohibited and punishable under UGC
              norms and applicable Indian law.
            </p>
          </div>
          <div className="info-detail-card">
            <span className="info-card-tag">ANTI-RAGGING COMMITTEE &amp; SQUAD</span>
            <h3>24×7 Campus Vigilance</h3>
            <p>
              Dedicated faculty-led Anti-Ragging Committees, Hostel Wardens, and Monitoring Squads
              actively oversee residential blocks, academic corridors, and laboratory spaces.
            </p>
          </div>
          <div className="info-detail-card">
            <span className="info-card-tag">MANDATORY UNDERTAKING</span>
            <h3>Student &amp; Parent Affidavit</h3>
            <p>
              Every admitted student and their parent/guardian submit the mandatory UGC
              Anti-Ragging Undertaking at the time of registration and onboarding.
            </p>
          </div>
          <div className="info-detail-card">
            <span className="info-card-tag">REPORT &amp; HELPLINE</span>
            <h3>Immediate Support Channels</h3>
            <p>
              Students can report concerns confidentially to the Dean&apos;s Office, University
              Proctorial Board, or National Anti-Ragging Helpline (<strong>1800-180-5522</strong>{' '}
              / <a href="mailto:admissions@mygyanvihar.com">admissions@mygyanvihar.com</a>).
            </p>
          </div>
        </div>

        <div className="info-callout-box">
          <h3>Safe &amp; Supportive Scientific Community</h3>
          <p>
            Need campus welfare assistance or admissions guidance? Reach us at{' '}
            <a href="tel:8306694440">83066 94440</a> or return to explore our laboratories and
            programs.
          </p>
          <div className="info-cta-row">
            <button type="button" className="info-primary-btn" onClick={() => onBackHome()}>
              Return to Applied Sciences Home →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
