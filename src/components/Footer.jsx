import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">
            <i className="fa-solid fa-compass"></i>
            <span>Aurevia · Punjab</span>
          </div>
          <p>
            An independent Punjab travel guide celebrating the heritage, spirituality, cuisine, and hospitality of Majha, Malwa, and Doaba.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore Aurevia</h4>
          <Link to="/">Home</Link>
          <Link to="/places">12 Destinations &amp; Attractions</Link>
          <Link to="/map">Interactive Punjab Map</Link>
          <Link to="/planner">Punjab Trip Planner</Link>
          <Link to="/favorites">Saved Bucket List</Link>
          <Link to="/travel-info">Travel Info &amp; Enquiry</Link>
          <Link to="/login">Traveler Sign In</Link>
        </div>

        <div className="footer-contact">
          <h4>Public Emergency Helplines</h4>
          <p><i className="fa-solid fa-shield-halved"></i> Unified Emergency: 112</p>
          <p><i className="fa-solid fa-truck-medical"></i> Medical Ambulance: 108</p>
          <p><i className="fa-solid fa-train"></i> Indian Railways Enquiry: 139</p>
          <p className="footer-disclaimer">
            Independent travel guide — not affiliated with any government tourism board.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Aurevia — Discover Punjab. Built with React &amp; OpenStreetMap.</p>
      </div>
    </footer>
  );
};
