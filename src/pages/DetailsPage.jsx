import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useFavorites } from '../context/FavoritesContext';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { LeafletMap } from '../components/LeafletMap';

export const DetailsPage = () => {
  const { id } = useParams();
  const { getItemById, eateries, addReview, getCustomReviews, loading } = useData();
  const { isFavorite, toggleFavorite, showToast } = useFavorites();
  const { isPlaying, speak, stop } = useSpeechSynthesis();

  // Controlled form state for user review (Requirement 8)
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState('5');
  const [reviewText, setReviewText] = useState('');

  const item = getItemById(id || 'qila-mubarak');

  useEffect(() => {
    if (item) {
      document.title = `${item.name} — Aurevia Bathinda`;
      window.scrollTo(0, 0);
    }
    return () => {
      stop();
    };
  }, [item]);

  if (loading) {
    return (
      <div className="loading-spinner-container">
        <i className="fas fa-spinner loading-spinner"></i>
        <p>Loading experience details...</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container section-padding" style={{ textAlign: 'center' }}>
        <div className="error-container">
          <i className="fas fa-exclamation-circle" style={{ fontSize: '3.5rem', color: 'var(--color-danger)', marginBottom: '1rem' }}></i>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>Spot Not Found</h2>
          <p style={{ marginBottom: '2rem' }}>The Bathinda destination or experience you requested does not exist or has moved.</p>
          <Link to="/explore" className="btn btn-primary">Browse All Bathinda Spots</Link>
        </div>
      </div>
    );
  }

  const fav = isFavorite(item.id);
  const customReviews = getCustomReviews(item.id);
  const combinedReviews = [...(item.reviews || []), ...customReviews];
  const nearbyFood = eateries.slice(0, 3);

  const handleAudioToggle = () => {
    if (isPlaying) {
      stop();
    } else {
      const narration = item.audioNarration || `${item.name}. ${item.description}`;
      speak(narration);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${item.name} — Aurevia Bathinda Guide`,
        text: item.tagline || item.description,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard! 📋', 'success');
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewText.trim()) return;

    const newReview = {
      author: reviewAuthor.trim(),
      rating: parseFloat(reviewRating),
      date: 'Just now',
      comment: reviewText.trim()
    };

    addReview(item.id, newReview);
    showToast('Thank you! Your review has been posted.', 'success');
    setReviewAuthor('');
    setReviewText('');
    setReviewRating('5');
  };

  return (
    <main>
      {/* Spot Hero Banner */}
      <section className="spot-detail-hero" style={{ backgroundImage: `url('${item.image}')` }}>
        <div className="overlay"></div>
        <div className="container detail-header-content">
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span className="badge badge-amber">{item.category}</span>
            <span className="badge badge-sky">{(item.type || 'destination').toUpperCase()}</span>
            {item.popular && (
              <span className="badge badge-navy">
                <i className="fas fa-fire"></i> Popular Highlight
              </span>
            )}
          </div>

          <h1 style={{ fontSize: '3rem', color: 'white', marginBottom: '0.25rem' }}>{item.name}</h1>
          {item.punjabiName && (
            <div style={{ fontSize: '1.5rem', color: 'var(--color-amber)', fontWeight: 700, marginBottom: '1rem' }}>
              {item.punjabiName}
            </div>
          )}

          <p style={{ fontSize: '1.15rem', maxWidth: '800px', color: '#e2e8f0', marginBottom: '1.75rem' }}>
            {item.tagline || item.description}
          </p>

          {/* Action Bar */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              id="save-spot-btn"
              className={`btn ${fav ? 'btn-accent' : 'btn-primary'}`}
              onClick={() => toggleFavorite(item.id, item.name)}
            >
              <i className={fav ? 'fas fa-heart' : 'far fa-heart'}></i>
              <span>{fav ? 'Saved in Bucket List' : 'Save to Bucket List'}</span>
            </button>

            <button
              type="button"
              id="audio-guide-btn"
              className="btn btn-dark"
              style={{ border: '1px solid rgba(255,255,255,0.2)' }}
              onClick={handleAudioToggle}
            >
              <i className={`fas fa-volume-${isPlaying ? 'mute text-danger' : 'up'}`} id="audio-icon"></i>
              <span id="audio-btn-text">{isPlaying ? 'Stop Audio Guide' : 'Listen Audio Guide'}</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
              onClick={handleShare}
            >
              <i className="fas fa-share-alt"></i> Share
            </button>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name + ' Bathinda Punjab')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <i className="fas fa-directions"></i> Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container section-padding">
        {/* Quick Info Grid */}
        <div className="quick-info-grid">
          <div className="info-card">
            <div className="info-card-icon"><i className="fas fa-clock"></i></div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-light)', textTransform: 'uppercase', fontWeight: 700 }}>Opening Timings</div>
              <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{item.timings || '9:00 AM – 6:00 PM'}</div>
            </div>
          </div>

          <div className="info-card">
            <div className="info-card-icon" style={{ background: 'var(--color-amber-light)', color: 'var(--color-amber-hover)' }}>
              <i className="fas fa-ticket-alt"></i>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-light)', textTransform: 'uppercase', fontWeight: 700 }}>Entry Ticket</div>
              <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{item.entryFee || item.priceRange || 'Free'}</div>
            </div>
          </div>

          <div className="info-card">
            <div className="info-card-icon"><i className="fas fa-hourglass-half"></i></div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-light)', textTransform: 'uppercase', fontWeight: 700 }}>Suggested Duration</div>
              <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{item.duration || '1.5 - 2 Hours'}</div>
            </div>
          </div>

          <div className="info-card">
            <div className="info-card-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
              <i className="fas fa-calendar-check"></i>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-light)', textTransform: 'uppercase', fontWeight: 700 }}>Best Visiting Time</div>
              <div style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{item.bestTime || 'October to March'}</div>
            </div>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem', marginTop: '2rem' }}>
          {/* Left Column */}
          <div>
            {/* Detailed Description */}
            <div style={{ background: 'var(--color-card)', padding: '2.25rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', marginBottom: '2.5rem', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'var(--color-navy)' }}>About {item.name}</h2>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--color-text-muted)', marginBottom: '1.75rem' }}>
                {item.description}
              </p>

              {item.highlights && item.highlights.length > 0 && (
                <>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--color-navy)' }}>Key Highlights & Experiences</h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {item.highlights.map((h, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.98rem', color: 'var(--color-text-main)' }}>
                        <i className="fas fa-check-circle" style={{ color: 'var(--color-sky)', marginTop: '4px' }}></i>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {item.howToReach && (
                <div style={{ marginTop: '1.75rem', padding: '1.25rem', background: 'var(--color-sky-light)', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid var(--color-sky)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--color-sky-hover)', marginBottom: '0.25rem' }}>
                    <i className="fas fa-route"></i> How to Reach
                  </div>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-navy)', margin: 0 }}>{item.howToReach}</p>
                </div>
              )}
            </div>

            {/* Interactive Leaflet Map for this spot */}
            <div style={{ background: 'var(--color-card)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', marginBottom: '2.5rem' }}>
              <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
                <h2 style={{ fontSize: '1.4rem', color: 'var(--color-navy)' }}>
                  <i className="fas fa-map-marked-alt" style={{ color: 'var(--color-sky)' }}></i> Exact Location
                </h2>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{item.location || 'Bathinda, Punjab'}</span>
              </div>
              <LeafletMap singleItem={item} height="320px" />
            </div>

            {/* Reviews Section */}
            <div style={{ background: 'var(--color-card)', padding: '2.25rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)' }}>
              <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.4rem', color: 'var(--color-navy)' }}>Traveler Reviews</h2>
                  <div style={{ color: 'var(--color-amber)', fontWeight: 700, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem' }}>
                    <i className="fas fa-star"></i>
                    <span>{item.rating}</span>
                    <span style={{ color: 'var(--color-text-light)', fontWeight: 400, fontSize: '0.9rem' }}>
                      ({combinedReviews.length} community reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
                {combinedReviews.map((rev, idx) => (
                  <div key={idx} style={{ padding: '1.25rem', background: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                    <div className="flex-between" style={{ marginBottom: '0.4rem' }}>
                      <strong style={{ color: 'var(--color-navy)' }}>{rev.author}</strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>{rev.date}</span>
                    </div>
                    <div style={{ color: 'var(--color-amber)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                      {'⭐'.repeat(Math.round(rev.rating))} ({rev.rating}/5)
                    </div>
                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', margin: 0 }}>
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>

              {/* Controlled Review Form (Requirement 8) */}
              <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', color: 'var(--color-navy)' }}>Share Your Experience</h3>
                <form onSubmit={handleReviewSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Your Name</label>
                      <input
                        type="text"
                        className="newsletter-input"
                        style={{ width: '100%', background: 'white', color: 'var(--color-text-main)' }}
                        placeholder="e.g. Jasleen Kaur"
                        value={reviewAuthor}
                        onChange={(e) => setReviewAuthor(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Your Rating</label>
                      <select
                        className="newsletter-input"
                        style={{ width: '100%', background: 'white', color: 'var(--color-text-main)' }}
                        value={reviewRating}
                        onChange={(e) => setReviewRating(e.target.value)}
                        required
                      >
                        <option value="5">⭐⭐⭐⭐⭐ (5 - Exceptional)</option>
                        <option value="4">⭐⭐⭐⭐ (4 - Very Good)</option>
                        <option value="3">⭐⭐⭐ (3 - Average)</option>
                        <option value="2">⭐⭐ (2 - Below Average)</option>
                        <option value="1">⭐ (1 - Disappointing)</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Your Review / Local Tips</label>
                    <textarea
                      rows="3"
                      className="newsletter-input"
                      style={{ width: '100%', background: 'white', color: 'var(--color-text-main)' }}
                      placeholder="Tell travelers what you enjoyed, best time to visit, or photo tips..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <i className="fas fa-paper-plane"></i> Post Review
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Right Column: Nearby Food & Wizard CTA */}
          <div>
            {/* Nearby Food Box */}
            <div style={{ background: 'var(--color-card)', padding: '1.75rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', marginBottom: '2rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-navy)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <i className="fas fa-utensils" style={{ color: 'var(--color-amber)' }}></i>
                <span>Nearby Malwa Delicacies</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {nearbyFood.map(eat => (
                  <Link
                    key={eat.id}
                    to={`/details/${encodeURIComponent(eat.id)}`}
                    style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', textDecoration: 'none', color: 'inherit', padding: '0.5rem', borderRadius: 'var(--radius-md)', transition: 'background 0.2s' }}
                    className="nearby-food-item"
                  >
                    <img src={eat.image} alt={eat.name} style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
                    <div>
                      <strong style={{ fontSize: '0.92rem', color: 'var(--color-navy)' }}>{eat.name}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>{eat.category} • ⭐ {eat.rating}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Trip Planner Hook */}
            <div style={{ background: 'linear-gradient(135deg, var(--color-navy), var(--color-navy-light))', color: 'white', padding: '2rem', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' }}>
              <div className="badge badge-amber" style={{ marginBottom: '0.75rem' }}>Interactive Wizard</div>
              <h3 style={{ fontSize: '1.4rem', color: 'white', marginBottom: '0.75rem' }}>Build a Custom Bathinda Itinerary</h3>
              <p style={{ fontSize: '0.92rem', color: '#cbd5e1', marginBottom: '1.5rem' }}>
                Combine <strong>{item.name}</strong> with top historical forts, boating lakes, and authentic Malwa dhabas.
              </p>
              <Link to="/planner" className="btn btn-primary" style={{ width: '100%' }}>
                <span>Launch 4-Step Planner</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
