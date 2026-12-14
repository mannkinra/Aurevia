import React from 'react';
import { Link } from 'react-router-dom';

const FALLBACK_IMAGE = '/assets/images/hero_bathinda_lake.jpg';

export const AttractionCard = ({
  spot,
  isFavorite,
  onToggleFavorite,
  onViewDetails,
  showCityBadge = false
}) => {
  if (!spot) return null;

  return (
    <article className="spot-card">
      <div className="card-image-wrap">
        <img
          src={spot.image || FALLBACK_IMAGE}
          alt={`${spot.name} in ${spot.cityName || 'Punjab'}`}
          className={`card-img ${spot.isCityCrop ? 'city-crop-img' : ''}`}
          loading="lazy"
          onError={(e) => {
            if (!e.currentTarget.dataset.fallbackApplied) {
              e.currentTarget.dataset.fallbackApplied = 'true';
              e.currentTarget.src = FALLBACK_IMAGE;
              e.currentTarget.classList.remove('city-crop-img');
            }
          }}
        />
        <span className="card-category">{spot.category}</span>

        <button
          type="button"
          className={`card-fav-btn ${isFavorite ? 'saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(spot.id);
          }}
          title={isFavorite ? 'Remove from Saved Places' : 'Save to Bucket List'}
          aria-label={isFavorite ? `Remove ${spot.name} from saved places` : `Save ${spot.name} to bucket list`}
        >
          <i className={`fa-${isFavorite ? 'solid' : 'regular'} fa-heart`}></i>
        </button>
      </div>

      <div className="card-body">
        <div className="card-header">
          <h3 className="card-title">{spot.name}</h3>
          {showCityBadge && spot.citySlug && (
            <Link to={`/places/${spot.citySlug}`} className="spot-city-pill">
              <i className="fa-solid fa-location-dot"></i> {spot.cityName}
            </Link>
          )}
        </div>

        <p className="card-tagline">{spot.tagline}</p>

        <div className="card-location-line">
          <i className="fa-solid fa-map-pin"></i>
          <span>{spot.location}</span>
        </div>

        <div className="card-meta">
          <span>
            <i className="fa-solid fa-ticket"></i> {spot.entryFee}
          </span>
          <span>
            <i className="fa-solid fa-clock"></i> {spot.timings.split('(')[0].trim()}
          </span>
        </div>

        <div className="card-actions-row">
          <button
            type="button"
            className="btn-details"
            onClick={() => onViewDetails(spot)}
          >
            View Details <i className="fa-solid fa-arrow-right"></i>
          </button>

          {showCityBadge && spot.citySlug && (
            <Link to={`/places/${spot.citySlug}`} className="btn-city-link" title={`Go to ${spot.cityName} guide`}>
              City Guide
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};
