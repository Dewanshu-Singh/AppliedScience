import React, { useState, useEffect } from 'react';
import './Hero.css';

export default function Hero() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    qualification: '',
    discipline: '',
    program: '',
    captchaInput: '',
    consent: false
  });

  const [captchaValue, setCaptchaValue] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // States list
  const states = [
    'Rajasthan', 'Delhi', 'Haryana', 'Uttar Pradesh', 'Madhya Pradesh', 
    'Punjab', 'Gujarat', 'Maharashtra', 'Karnataka', 'Bihar', 'Other'
  ];

  // Qualifications list
  const qualifications = [
    '10th Standard', '12th Standard / Equivalent', 'Diploma', 'Graduate', 'Post Graduate'
  ];

  // Discipline mapping to Programs
  const disciplinePrograms = {
    'Biotechnology': ['B.Sc. (Hons) Biotechnology', 'M.Sc. Biotechnology', 'Ph.D. Biotechnology'],
    'Microbiology': ['B.Sc. (Hons) Microbiology', 'M.Sc. Microbiology'],
    'Physics': ['B.Sc. (Hons) Physics', 'M.Sc. Physics', 'Ph.D. Physics'],
    'Chemistry': ['B.Sc. (Hons) Chemistry', 'M.Sc. Chemistry', 'Ph.D. Chemistry'],
    'Mathematics': ['B.Sc. (Hons) Mathematics', 'M.Sc. Mathematics'],
    'Agriculture': ['B.Sc. (Hons) Agriculture', 'M.Sc. Agronomy', 'Ph.D. Agriculture']
  };

  const disciplines = Object.keys(disciplinePrograms);

  // Generate a random 5-digit Captcha
  const generateCaptcha = () => {
    const code = Math.floor(10000 + Math.random() * 90000).toString();
    setCaptchaValue(code);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear field-specific error as user types/interacts
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleDisciplineChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      discipline: value,
      program: '' // Reset program selection when discipline changes
    }));

    if (errors.discipline || errors.program) {
      setErrors(prev => ({ ...prev, discipline: null, program: null }));
    }
  };

  // Form Validation
  const validateForm = () => {
    const tempErrors = {};
    
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      tempErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    
    if (!formData.state) tempErrors.state = 'Please select your state';
    if (!formData.qualification) tempErrors.qualification = 'Please select your qualification';
    if (!formData.discipline) tempErrors.discipline = 'Please select a discipline';
    if (!formData.program) tempErrors.program = 'Please select a program';
    
    if (!formData.captchaInput) {
      tempErrors.captchaInput = 'Please enter CAPTCHA';
    } else if (formData.captchaInput !== captchaValue) {
      tempErrors.captchaInput = 'CAPTCHA does not match';
    }
    
    if (!formData.consent) tempErrors.consent = 'You must authorize contact to proceed';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      // Here you would normally submit the data to a server
    } else {
      // Regenerate captcha on validation failure for security
      generateCaptcha();
      setFormData(prev => ({ ...prev, captchaInput: '' }));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      state: '',
      qualification: '',
      discipline: '',
      program: '',
      captchaInput: '',
      consent: false
    });
    setIsSubmitted(false);
    generateCaptcha();
    setErrors({});
  };

  return (
    <section className="hero-section">
      <div className="hero-container">
        
        {/* Left Column: Info Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-highlight">School of Applied Sciences</span>
            <span className="badge-divider">•</span>
            <span className="badge-text">Admissions Open 2026-27</span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-primary">Global Placements.</span><br />
            <span className="title-primary">Industry Leadership.</span><br />
            <span className="title-accent">Your Career Starts Here.</span>
          </h1>
          
          <p className="hero-description">
            The ultimate measure of any university is not just what happens inside its classrooms — 
            it's where its graduates go next. At SGVU's School of Applied Sciences, our alumni are 
            building careers at India's most respected research organizations, global pharmaceutical 
            companies, and leading academic institutions. This isn't aspiration — this is track record.
          </p>
          
          <div className="hero-actions">
            <button 
              className="btn-primary-cta"
              onClick={() => document.getElementById('name-input')?.focus()}
            >
              Apply Now 
              <span className="arrow-icon">→</span>
            </button>
            
            <a href="#" className="btn-secondary-cta" onClick={(e) => {
              e.preventDefault();
              alert("Brochure download started!");
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="download-icon">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download Brochure
            </a>
          </div>

          <div className="hero-stats-row">
            <div className="hero-stat-card">
              <div className="stat-glow"></div>
              <span className="stat-number">₹50M+</span>
              <span className="stat-label">Govt. Research Funding</span>
            </div>
            <div className="hero-stat-card">
              <div className="stat-glow"></div>
              <span className="stat-number">50+</span>
              <span className="stat-label">Global Recruiters</span>
            </div>
            <div className="hero-stat-card">
              <div className="stat-glow"></div>
              <span className="stat-number">15+</span>
              <span className="stat-label">Advanced Research Labs</span>
            </div>
          </div>
        </div>

        {/* Right Column: Admissions Card Form */}
        <div className="hero-form-wrapper" id="apply-form-section">
          {isSubmitted ? (
            <div className="form-success-card">
              <div className="success-icon-wrapper">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#00348F" strokeWidth="2.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h2>Application Submitted!</h2>
              <p>Thank you for applying to Suresh Gyan Vihar University. Our admissions counselor will contact you shortly.</p>
              <button className="btn-success-reset" onClick={resetForm}>
                Submit Another Application
              </button>
            </div>
          ) : (
            <div className="hero-form-card">
              <div className="form-badge-container">
                <span className="form-status-badge">ADMISSIONS OPEN 2026</span>
              </div>
              <h2 className="form-title">APPLY FOR SGVUEE 2026</h2>
              
              <form onSubmit={handleSubmit} className="admissions-form">
                
                {/* Name */}
                <div className="form-group">
                  <input 
                    type="text" 
                    id="name-input"
                    name="name" 
                    placeholder="Name *" 
                    value={formData.name} 
                    onChange={handleInputChange}
                    className={errors.name ? 'input-error' : ''}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                {/* Email */}
                <div className="form-group">
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="Email *" 
                    value={formData.email} 
                    onChange={handleInputChange}
                    className={errors.email ? 'input-error' : ''}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                {/* Phone */}
                <div className="form-group phone-group">
                  <span className="country-code">+91</span>
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="Enter Mobile No. *" 
                    value={formData.phone} 
                    onChange={handleInputChange}
                    className={errors.phone ? 'input-error' : ''}
                    maxLength="10"
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                {/* State & Qualification Row */}
                <div className="form-row">
                  <div className="form-group half-width">
                    <select 
                      name="state" 
                      value={formData.state} 
                      onChange={handleInputChange}
                      className={errors.state ? 'input-error' : ''}
                    >
                      <option value="">State *</option>
                      {states.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                    {errors.state && <span className="error-text">{errors.state}</span>}
                  </div>

                  <div className="form-group half-width">
                    <select 
                      name="qualification" 
                      value={formData.qualification} 
                      onChange={handleInputChange}
                      className={errors.qualification ? 'input-error' : ''}
                    >
                      <option value="">Qualification *</option>
                      {qualifications.map(q => (
                        <option key={q} value={q}>{q}</option>
                      ))}
                    </select>
                    {errors.qualification && <span className="error-text">{errors.qualification}</span>}
                  </div>
                </div>

                {/* Discipline Interested In */}
                <div className="form-group">
                  <select 
                    name="discipline" 
                    value={formData.discipline} 
                    onChange={handleDisciplineChange}
                    className={errors.discipline ? 'input-error' : ''}
                  >
                    <option value="">Discipline Interested In *</option>
                    {disciplines.map(disc => (
                      <option key={disc} value={disc}>{disc}</option>
                    ))}
                  </select>
                  {errors.discipline && <span className="error-text">{errors.discipline}</span>}
                </div>

                {/* Program dropdown (dynamically populated based on discipline selection) */}
                <div className="form-group">
                  <select 
                    name="program" 
                    value={formData.program} 
                    onChange={handleInputChange}
                    disabled={!formData.discipline}
                    className={errors.program ? 'input-error' : ''}
                  >
                    <option value="">Select Program *</option>
                    {formData.discipline && disciplinePrograms[formData.discipline].map(prog => (
                      <option key={prog} value={prog}>{prog}</option>
                    ))}
                  </select>
                  {errors.program && <span className="error-text">{errors.program}</span>}
                </div>

                {/* Captcha verification section */}
                <div className="captcha-section">
                  <div className="captcha-display">
                    <span className="captcha-text">{captchaValue}</span>
                    <button type="button" className="btn-captcha-refresh" onClick={generateCaptcha} title="Refresh Captcha">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
                      </svg>
                    </button>
                  </div>
                  <div className="captcha-input-group">
                    <input 
                      type="text" 
                      name="captchaInput" 
                      placeholder="Enter Captcha" 
                      value={formData.captchaInput} 
                      onChange={handleInputChange}
                      className={errors.captchaInput ? 'input-error' : ''}
                      maxLength="5"
                    />
                    {errors.captchaInput && <span className="error-text">{errors.captchaInput}</span>}
                  </div>
                </div>

                {/* Consent checkbox */}
                <div className="consent-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      name="consent" 
                      checked={formData.consent} 
                      onChange={handleInputChange} 
                    />
                    <span className="checkmark"></span>
                    <span className="consent-text">
                      I authorize Suresh Gyan Vihar University to contact me via email, SMS, WhatsApp and call. This will override the registry on DND / NDNC.
                    </span>
                  </label>
                  {errors.consent && <span className="error-text block-error">{errors.consent}</span>}
                </div>

                {/* Submit button */}
                <button type="submit" className="btn-submit">
                  APPLY NOW
                </button>

              </form>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
