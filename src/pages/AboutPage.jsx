import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useFavorites } from '../context/FavoritesContext';
import { FAQAccordion } from '../components/FAQAccordion';

export const AboutPage = () => {
  const { faqs } = useData();
  const { showToast } = useFavorites();

  // Requirement 8: Controlled form for Concierge Booking Inquiry
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    tourType: 'Heritage Fort & History Walk',
    date: '',
    groupSize: 'Couple / 2 Travelers',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'About & Local Concierge — Aurevia Bathinda';
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      showToast('Please fill in all required fields.', 'warning');
      return;
    }

    setSubmitted(true);
    showToast(`Thank you, ${formData.name}! Your inquiry for "${formData.tourType}" has been received. Our local guide will contact you on WhatsApp shortly.`, 'success', 5000);

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      tourType: 'Heritage Fort & History Walk',
      date: '',
      groupSize: 'Couple / 2 Travelers',
      message: ''
    });
  };

  return (
    <main className="section-padding" style={{ paddingTop: '2.5rem' }}>
      <div className="container">
        {/* ==========================================
            ABOUT BATHINDA & HERITAGE STORY
            ========================================== */}
        <section style={{ marginBottom: '5rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <span className="badge badge-sky" style={{ marginBottom: '0.5rem' }}>About the City & Mission</span>
            <h1 style={{ fontSize: '2.8rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>The Living Heritage of Malwa</h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
              Aurevia is a premier civic initiative dedicated to promoting sustainable tourism, local handicraft artisans, and authentic Punjabi food culture in the historic city of Bathinda.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3.5rem', alignItems: 'center', background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '3rem', boxShadow: 'var(--shadow-sm)' }}>
            <div>
              <span className="badge badge-amber" style={{ marginBottom: '0.75rem' }}>1,400 Years of History</span>
              <h2 style={{ fontSize: '2rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>Why Bathinda Captivates Every Traveler</h2>
              <p style={{ fontSize: '1.02rem', lineHeight: 1.8, color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
                Named after the Bhati Rajput kings and chronicled since antiquity, Bathinda is the spiritual and cultural heart of Malwa. Here stands <strong>Qila Mubarak</strong>, towering proudly over the city as a testament to medieval Indian military brick architecture and the dramatic tale of Empress <strong>Razia Sultana</strong>.
              </p>
              <p style={{ fontSize: '1.02rem', lineHeight: 1.8, color: 'var(--color-text-muted)', marginBottom: '1.75rem' }}>
                Beyond monuments, Bathinda has transformed into an energetic educational and industrial powerhouse surrounded by scenic lakes, lush botanical gardens, and world-renowned sweet confectioners crafting the original pure Desi Ghee <strong>Dhodha</strong>.
              </p>

              <div className="grid-2" style={{ gap: '1rem' }}>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-sky)' }}>
                  <strong style={{ color: 'var(--color-navy)', fontSize: '0.95rem' }}>Empowering Local Artisans</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: 0 }}>Direct connections to Phulkari weavers and sweet makers.</p>
                </div>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-amber)' }}>
                  <strong style={{ color: 'var(--color-navy)', fontSize: '0.95rem' }}>Eco-Tourism & Clean Lakes</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: 0 }}>Promoting responsible, litter-free heritage visits.</p>
                </div>
              </div>
            </div>

            <div>
              <img
                src="/assets/images/hero_bathinda_lake.jpg"
                alt="Bathinda Thermal Lake Sunset"
                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', width: '100%', height: '360px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </section>

        {/* ==========================================
            LOCAL CONCIERGE & BOOKING INQUIRY FORM
            ========================================== */}
        <section id="concierge" style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem', alignItems: 'flex-start' }}>
            {/* Left Info Card */}
            <div style={{ background: 'linear-gradient(135deg, var(--color-navy), var(--color-navy-light))', color: 'white', padding: '3rem', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)' }}>
              <span className="badge badge-amber" style={{ marginBottom: '1rem' }}>Local Support</span>
              <h2 style={{ fontSize: '2.2rem', color: 'white', marginBottom: '1rem' }}>Bathinda Concierge Desk</h2>
              <p style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.7, marginBottom: '2rem' }}>
                Planning a group tour, school excursion, photography walk, or need an authorized Punjabi heritage guide for Qila Mubarak & Talwandi Sabo?
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.95rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-sky)' }}>
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Helpdesk Location</div>
                    <strong>GT Road, Near Railway Station, Bathinda</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                    <i className="fab fa-whatsapp"></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Direct WhatsApp Helpline</div>
                    <strong>+91 98765 43210</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-amber)' }}>
                    <i className="fas fa-clock"></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Working Hours</div>
                    <strong>09:00 AM – 08:00 PM (Mon – Sun)</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Controlled Concierge Form (Requirement 8) */}
            <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '2.5rem', boxShadow: 'var(--shadow-md)' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>Custom Tour & Guide Inquiry</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginBottom: '1.75rem' }}>
                Fill out this form to receive a customized quote and instant WhatsApp itinerary summary.
              </p>

              {submitted && (
                <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#dcfce7', color: '#15803d', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <i className="fas fa-check-circle" style={{ fontSize: '1.25rem' }}></i>
                  <span style={{ fontSize: '0.92rem' }}>Inquiry submitted successfully! We will connect with you shortly.</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="newsletter-input"
                      style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                      placeholder="e.g. Navjot Singh"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="newsletter-input"
                      style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                      placeholder="10-digit number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="newsletter-input"
                      style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                      Experience Type
                    </label>
                    <select
                      id="tourType"
                      className="newsletter-input"
                      style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                      value={formData.tourType}
                      onChange={handleInputChange}
                    >
                      <option value="Heritage Fort & History Walk">🏰 Heritage Fort & History Walk</option>
                      <option value="Lakeside Boating & Leisure">⛵ Lakeside Boating & Sunset Tour</option>
                      <option value="Malwa Food & Sweet Crawl">🍲 Malwa Dhaba & Dhodha Crawl</option>
                      <option value="Damdama Sahib Spiritual Excursion">✨ Damdama Sahib Spiritual Trip</option>
                      <option value="Full Weekend Custom Package">🎒 Full Weekend Custom Package</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                      Planned Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      className="newsletter-input"
                      style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                      value={formData.date}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                      Group Size
                    </label>
                    <select
                      id="groupSize"
                      className="newsletter-input"
                      style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                      value={formData.groupSize}
                      onChange={handleInputChange}
                    >
                      <option value="Solo Traveler">Solo Traveler (1 Person)</option>
                      <option value="Couple / 2 Travelers">Couple / 2 Travelers</option>
                      <option value="Family (3-5 Members)">Family (3-5 Members)</option>
                      <option value="Small Group (6-10)">Small Group (6-10)</option>
                      <option value="Large Tour Group (10+)">Large Tour Group (10+)</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                    Special Requests / Vehicle Preferences
                  </label>
                  <textarea
                    id="message"
                    rows="3"
                    className="newsletter-input"
                    style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                    placeholder="e.g. AC Cab requirement, English/Punjabi speaking guide, hotel pick-up..."
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <i className="fas fa-paper-plane"></i> Submit Concierge Inquiry
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* ==========================================
            EMERGENCY HELPLINES & FAQS
            ========================================== */}
        <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '4.5rem' }} id="faq">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3.5rem' }}>
            {/* Emergency Directory Cards */}
            <div>
              <span className="badge badge-amber" style={{ marginBottom: '0.5rem' }}>Essential Numbers</span>
              <h2 style={{ fontSize: '2rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>Emergency & Helpline Directory</h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', marginBottom: 20 }}>
                Save these verified local emergency helplines during your stay in Bathinda district.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: 'var(--radius-md)', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                    <i className="fas fa-shield-alt"></i>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Police Emergency & PCR</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Toll Free: 112 / Station: 0164-2212100</div>
                  </div>
                  <a href="tel:112" className="btn btn-secondary btn-sm" style={{ color: 'var(--color-danger)' }}>
                    <i className="fas fa-phone"></i> Call
                  </a>
                </div>

                <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: 'var(--radius-md)', background: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                    <i className="fas fa-hospital"></i>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>AIIMS Bathinda / Civil Hospital</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Emergency: 0164-2867000 / 0164-2212354</div>
                  </div>
                  <a href="tel:01642867000" className="btn btn-secondary btn-sm">
                    <i className="fas fa-phone"></i> Call
                  </a>
                </div>

                <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: 'var(--radius-md)', background: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                    <i className="fas fa-train"></i>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Bathinda Junction Railway Helpline</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Rail Madad: 139 / Inquiry: 0164-2252131</div>
                  </div>
                  <a href="tel:139" className="btn btn-secondary btn-sm">
                    <i className="fas fa-phone"></i> Call
                  </a>
                </div>
              </div>
            </div>

            {/* FAQ Accordion Component */}
            <div>
              <span className="badge badge-sky" style={{ marginBottom: '0.5rem' }}>Travel Queries</span>
              <h2 style={{ fontSize: '2rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>Frequently Asked Questions</h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', marginBottom: 20 }}>
                Everything you need to know before visiting Bathinda.
              </p>
              <FAQAccordion faqs={faqs} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
