import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export const Navbar = ({ favoritesCount, currentUser }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const firstName = currentUser?.fullName?.trim().split(/\s+/)[0] || 'Traveler';
  const initial = firstName[0]?.toUpperCase() || 'A';

  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-top-row">
          <NavLink to="/" className="nav-brand" onClick={closeMenu}>
            <i className="fa-solid fa-compass brand-icon"></i>
            <span className="brand-title">AUREVIA</span>
            <span className="brand-badge">PUNJAB</span>
          </NavLink>

          <button
            type="button"
            className="nav-toggle-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-house"></i> Home
          </NavLink>

          <NavLink
            to="/places"
            onClick={closeMenu}
            className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-location-dot"></i> Destinations
          </NavLink>

          <NavLink
            to="/map"
            onClick={closeMenu}
            className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-map"></i> Punjab Map
          </NavLink>

          <NavLink
            to="/planner"
            onClick={closeMenu}
            className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-calculator"></i> Trip Planner
          </NavLink>

          <NavLink
            to="/favorites"
            onClick={closeMenu}
            className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-heart"></i> Saved
            {favoritesCount > 0 && <span className="fav-badge">{favoritesCount}</span>}
          </NavLink>

          <NavLink
            to="/travel-info"
            onClick={closeMenu}
            className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-circle-info"></i> Travel Info
          </NavLink>

          <NavLink
            to="/login"
            onClick={closeMenu}
            className={({ isActive }) => `nav-btn nav-auth-btn ${isActive ? 'active' : ''}`}
          >
            {currentUser ? (
              <span className="nav-user-pill">
                <span className="nav-user-avatar" aria-hidden="true">{initial}</span>
                <span>{firstName}</span>
              </span>
            ) : (
              <>
                <i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i> Sign In
              </>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
