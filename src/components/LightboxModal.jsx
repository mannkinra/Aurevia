import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export const LightboxModal = ({ photo, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!photo) return null;

  return (
    <div
      className="lightbox-backdrop open"
      id="gallery-lightbox-modal"
      onClick={(e) => {
        if (e.target.id === 'gallery-lightbox-modal') onClose();
      }}
    >
      <div className="lightbox-content">
        <button className="lightbox-close-btn" onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        <img src={photo.url} alt={photo.title} id="lightbox-image" />
        <div className="lightbox-caption">
          <h3 id="lightbox-title" style={{ color: 'white', fontSize: '1.4rem', marginBottom: '0.4rem' }}>
            {photo.title}
          </h3>
          <p id="lightbox-caption" style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
            {photo.caption}
          </p>
          {photo.spotId && (
            <Link
              to={`/details/${encodeURIComponent(photo.spotId)}`}
              id="lightbox-spot-link"
              className="btn btn-primary btn-sm"
              onClick={onClose}
            >
              <span>View Experience Details</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
