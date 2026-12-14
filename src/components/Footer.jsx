import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export const Footer = () => {
  // Requirement 8: Controlled form component with useState
  const [email, setEmail] = useState('');
  const { showToast } = useFavorites();

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      showToast('Thank you for subscribing to Aurevia Bathinda Travel updates!', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="site-footer" id="global-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand & Bio */}
          <div className="footer-col">
            <div className="brand-logo" style={{ marginBottom: '1rem' }}>
              <div className="brand-icon">
                <i className="fas fa-compass"></i>
              </div>
              <span>Aure<span className="accent">via</span></span>
            </div>
            <p style={{ marginBottom: '1.25rem', fontSize: '0.92rem', color: '#94a3b8' }}>
              Your smart, local guide to the historic Heart of Malwa. Curated for travelers, history buffs, and food lovers seeking authentic Bathinda experiences.
            </p>
            <div className="social-links" style={{ display: 'flex', gap: '0.75rem', fontSize: '1.1rem' }}>
              <a href="#facebook" className="nav-fav-badge" style={{ width: '36px', height: '36px' }} aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#instagram" className="nav-fav-badge" style={{ width: '36px', height: '36px' }} aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#twitter" className="nav-fav-badge" style={{ width: '36px', height: '36px' }} aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="nav-fav-badge" style={{ width: '36px', height: '36px' }} aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4>Quick Navigation</h4>
            <ul>
              <li><Link to="/">Home Overview</Link></li>
              <li><Link to="/explore?tab=places">Historical Forts & Lakes</Link></li>
              <li><Link to="/explore?tab=food">Malwa Dhabas & Sweets</Link></li>
              <li><Link to="/planner">4-Step Trip Wizard</Link></li>
              <li><Link to="/favorites">Bucket List & Gallery</Link></li>
              <li><Link to="/about">Local Concierge</Link></li>
            </ul>
          </div>

          {/* Col 3: Emergency Contacts */}
          <div className="footer-col">
            <h4>Emergency Contacts</h4>
            <div className="emergency-pills">
              <div className="emergency-pill">
                <i className="fas fa-shield-alt"></i>
                <div>
                  <strong>Police Control:</strong> 112
                </div>
              </div>
              <div className="emergency-pill">
                <i className="fas fa-hospital"></i>
                <div>
                  <strong>Civil Hospital:</strong> 0164-2212354
                </div>
              </div>
              <div className="emergency-pill">
                <i className="fas fa-train"></i>
                <div>
                  <strong>Railway Enquiry:</strong> 139
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div className="footer-col">
            <h4>Malwa Travel Updates</h4>
            <p style={{ fontSize: '0.88rem', marginBottom: '0.75rem', color: '#94a3b8' }}>
              Receive seasonal itinerary guides, festival alerts, and exclusive local culinary recommendations.
            </p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary btn-sm">Join</button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} Aurevia. Built with local pride for Punjab Tourism.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/about#faq">FAQs</Link>
            <Link to="/about#concierge">Contact Concierge</Link>
            <Link to="/planner">Trip Planner</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
