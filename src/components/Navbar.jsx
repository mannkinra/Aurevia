import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export const Navbar = ({ onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { favorites } = useFavorites();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="glass-nav" id="global-header">
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={closeMobileMenu} aria-label="Aurevia Bathinda Homepage">
          <div className="brand-icon">
            <i className="fas fa-compass"></i>
          </div>
          <span>Aure<span className="accent">via</span></span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/explore" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Explore
            </NavLink>
          </li>
          <li>
            <NavLink to="/planner" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Trip Planner
            </NavLink>
          </li>
          <li>
            <NavLink to="/favorites" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Bucket List & Gallery
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              About & Concierge
            </NavLink>
          </li>
        </ul>

        {/* Action Controls */}
        <div className="nav-actions">
          <button
            className="search-trigger-btn"
            onClick={onOpenSearch}
            title="Search Bathinda (Ctrl+K)"
            aria-label="Open search dialog"
          >
            <i className="fas fa-search"></i>
            <span>Search spots...</span>
            <kbd>Ctrl K</kbd>
          </button>

          <Link to="/favorites" className="nav-fav-badge" title="My Saved Bucket List" aria-label="View bucket list">
            <i className="fas fa-heart"></i>
            <span className="badge-count" id="nav-fav-counter">{favorites.length}</span>
          </Link>

          <button
            className="mobile-toggle-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <i className={mobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`} id="mobile-nav-drawer">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
          Home
        </NavLink>
        <NavLink to="/explore" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
          Explore Directory
        </NavLink>
        <NavLink to="/planner" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
          Trip Planner & Budget
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
          Bucket List & Gallery
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
          About & Local Concierge
        </NavLink>
      </div>
    </header>
  );
};
