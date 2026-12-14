import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

// Requirement 5: Modular React component with props & state
export const SpotCard = ({ item }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(item.id);
  const detailUrl = `/details/${encodeURIComponent(item.id)}`;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(item.id, item.name);
  };

  return (
    <article className="spot-card" id={`card-${item.id}`}>
      <div className="spot-image-wrapper">
        <img src={item.image} alt={item.name} loading="lazy" />
        <span className="spot-category-badge">{item.category}</span>
        <button
          type="button"
          className={`spot-fav-btn ${fav ? 'active' : ''}`}
          data-fav-id={item.id}
          title={fav ? 'Remove from Saved' : 'Save to Bucket List'}
          onClick={handleFavoriteClick}
          aria-label={fav ? 'Remove from bucket list' : 'Add to bucket list'}
        >
          <i className={fav ? 'fas fa-heart text-danger' : 'far fa-heart'}></i>
        </button>
      </div>

      <div className="spot-content">
        <div className="spot-meta">
          <div className="spot-rating">
            <i className="fas fa-star"></i>
            <span>{item.rating}</span>
            <span style={{ color: 'var(--color-text-light)', fontWeight: 400 }}>
              ({item.reviewsCount || 50})
            </span>
          </div>
          <div className="spot-location">
            <i className="fas fa-map-marker-alt"></i>
            <span>{item.location || 'Bathinda'}</span>
          </div>
        </div>

        <h3 className="spot-title">
          <Link to={detailUrl}>{item.name}</Link>
        </h3>
        
        {item.punjabiName && (
          <div className="spot-punjabi">{item.punjabiName}</div>
        )}
        
        <p className="spot-desc">{item.description || item.tagline}</p>

        <div className="spot-footer">
          <div className="spot-price-info">
            <span className="spot-price-label">Estimated Cost</span>
            <span className="spot-price-val">{item.priceRange || 'Free'}</span>
          </div>
          <Link to={detailUrl} className="btn btn-secondary btn-sm">
            <span>View Details</span>
            <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </article>
  );
};
