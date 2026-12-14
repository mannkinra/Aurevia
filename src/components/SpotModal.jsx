import React from 'react';
import { Link } from 'react-router-dom';

const FALLBACK_IMAGE = '/assets/images/hero_bathinda_lake.jpg';

export const SpotModal = ({ spot, onClose, isFavorite, onToggleFavorite }) => {
  if (!spot) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={spot.name}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close details">
          <i className="fa-solid fa-xmark"></i>
        </button>

        <div className="modal-img-container">
          <img
            src={spot.image || FALLBACK_IMAGE}
            alt={spot.name}
            className={`modal-img ${spot.isCityCrop ? 'city-crop-img' : ''}`}
            onError={(e) => {
              if (!e.currentTarget.dataset.fallbackApplied) {
                e.currentTarget.dataset.fallbackApplied = 'true';
                e.currentTarget.src = FALLBACK_IMAGE;
                e.currentTarget.classList.remove('city-crop-img');
              }
            }}
          />
          <div className="modal-img-overlay">
            <span className="modal-category">
              {spot.category}{spot.cityName ? ` · ${spot.cityName}` : ''}
            </span>
            <h2 className="modal-title">{spot.name}</h2>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-meta-grid">
            <div className="meta-box">
              <i className="fa-solid fa-clock"></i>
              <div>
                <strong>Timings</strong>
                <p>{spot.timings}</p>
              </div>
            </div>

            <div className="meta-box">
              <i className="fa-solid fa-ticket"></i>
              <div>
                <strong>Entry Info</strong>
                <p>{spot.entryFee}</p>
              </div>
            </div>

            <div className="meta-box">
              <i className="fa-solid fa-calendar-check"></i>
              <div>
                <strong>Best Time</strong>
                <p>{spot.bestTime}</p>
              </div>
            </div>

            <div className="meta-box">
              <i className="fa-solid fa-map-pin"></i>
              <div>
                <strong>Location</strong>
                <p>{spot.location}</p>
              </div>
            </div>
          </div>

          <div className="modal-desc-section">
            <h3>About this Attraction</h3>
            <p>{spot.description}</p>
          </div>

          <div className="modal-footer">
            <div className="modal-footer-left">
              <button
                type="button"
                className={`btn-fav-toggle ${isFavorite ? 'active' : ''}`}
                onClick={() => onToggleFavorite(spot.id)}
              >
                <i className={`fa-${isFavorite ? 'solid' : 'regular'} fa-heart`}></i>
                {isFavorite ? ' Saved in Bucket List' : ' Add to Bucket List'}
              </button>

              {spot.citySlug && (
                <Link
                  to={`/places/${spot.citySlug}`}
                  className="btn-city-link"
                  onClick={onClose}
                >
                  Open {spot.cityName} Guide
                </Link>
              )}
            </div>

            <button type="button" className="btn-close" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
