import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  useEffect(() => {
    document.title = 'Page Not Found — Aurevia Bathinda';
  }, []);

  return (
    <main className="container section-padding" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="error-container">
        <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--color-sky)', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>
          404
        </div>
        <h1 style={{ fontSize: '1.8rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
          Destination Not Found
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
          The page you are looking for has been moved, removed, or never existed in Bathinda's map.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">
            <i className="fas fa-home"></i> Back to Homepage
          </Link>
          <Link to="/explore" className="btn btn-secondary">
            <i className="fas fa-compass"></i> Explore All Spots
          </Link>
        </div>
      </div>
    </main>
  );
};
