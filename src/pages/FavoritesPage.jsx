import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useFavorites } from '../context/FavoritesContext';
import { LightboxModal } from '../components/LightboxModal';

export const FavoritesPage = () => {
  const { getAllItems, gallery } = useData();
  const {
    favorites,
    visited,
    toggleFavorite,
    clearAllFavorites,
    toggleVisited,
    isVisited,
    savedTrips,
    deleteTrip
  } = useFavorites();

  const [activeGalleryCategory, setActiveGalleryCategory] = useState('all');
  const [activeLightboxPhoto, setActiveLightboxPhoto] = useState(null);

  useEffect(() => {
    document.title = 'My Bucket List & Inspiration Gallery — Aurevia Bathinda';
    window.scrollTo(0, 0);
  }, []);

  const allItems = getAllItems();
  const savedItems = allItems.filter(item => favorites.includes(item.id));
  const visitedCount = savedItems.filter(item => isVisited(item.id)).length;
  const progressPercent = savedItems.length > 0 ? Math.round((visitedCount / savedItems.length) * 100) : 0;

  // Estimated budget for bucket list
  const totalBucketListCost = useMemo(() => {
    return savedItems.reduce((acc, item) => {
      return acc + (typeof item.budget === 'number' ? item.budget : 0);
    }, 0);
  }, [savedItems]);

  // Filtered gallery items
  const filteredGallery = useMemo(() => {
    if (activeGalleryCategory === 'all') return gallery;
    return gallery.filter(photo => photo.category === activeGalleryCategory);
  }, [gallery, activeGalleryCategory]);

  return (
    <main className="section-padding" style={{ paddingTop: '2.5rem' }}>
      <div className="container">
        {/* ==========================================
            SECTION 1: BUCKET LIST & SAVED TRIPS
            ========================================== */}
        <section style={{ marginBottom: '5rem' }}>
          {/* Header & Metrics */}
          <div className="flex-between" style={{ marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge badge-amber"><i className="fas fa-heart"></i> Saved Collection</span>
                <span className="badge badge-sky">Offline Persisted</span>
              </div>
              <h1 style={{ fontSize: '2.5rem', color: 'var(--color-navy)', marginBottom: '0.25rem' }}>
                My Bathinda Bucket List
              </h1>
              <p style={{ fontSize: '1.02rem', color: 'var(--color-text-muted)' }}>
                Check off spots you have visited and keep track of your saved experiences on Aurevia.
              </p>
            </div>

            {savedItems.length > 0 && (
              <button
                type="button"
                id="clear-all-favs-btn"
                className="btn btn-secondary btn-sm"
                style={{ color: 'var(--color-danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                onClick={clearAllFavorites}
              >
                <i className="fas fa-trash-alt"></i> Clear Bucket List
              </button>
            )}
          </div>

          {/* Metrics Overview */}
          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            {/* Metric 1 */}
            <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: 'var(--radius-md)', background: 'var(--color-sky-light)', color: 'var(--color-sky-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                <i className="fas fa-bookmark"></i>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', textTransform: 'uppercase', fontWeight: 700 }}>Saved Experiences</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-navy)' }}>{savedItems.length}</div>
              </div>
            </div>

            {/* Metric 2 */}
            <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: 'var(--radius-md)', background: '#dcfce7', color: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                <i className="fas fa-check-circle"></i>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', textTransform: 'uppercase', fontWeight: 700 }}>Exploration Progress</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                  {visitedCount} of {savedItems.length} visited ({progressPercent}%)
                </div>
                <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--color-success)', transition: 'width 0.3s ease' }}></div>
                </div>
              </div>
            </div>

            {/* Metric 3 */}
            <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: 'var(--radius-md)', background: 'var(--color-amber-light)', color: 'var(--color-amber-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                <i className="fas fa-rupee-sign"></i>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', textTransform: 'uppercase', fontWeight: 700 }}>Est. Bucket List Cost</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-amber-hover)' }}>₹{totalBucketListCost}</div>
              </div>
            </div>
          </div>

          {/* Two-Column: Bucket List Items + Saved Custom Trips */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2.5rem', alignItems: 'flex-start' }}>
            {/* Left: Bucket List */}
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--color-navy)', marginBottom: '1.25rem' }}>Saved Spots & Delicacies</h3>
              
              {savedItems.length === 0 ? (
                <div style={{ padding: '3.5rem 1.5rem', textAlign: 'center', background: 'var(--color-card)', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--color-border)' }}>
                  <i className="far fa-heart" style={{ fontSize: '3rem', color: 'var(--color-text-light)', marginBottom: '1rem' }}></i>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-navy)' }}>Your Bucket List is Empty</h4>
                  <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>Explore Bathinda attractions and click the heart button to save your favorites.</p>
                  <Link to="/explore" className="btn btn-primary btn-sm">Explore Bathinda Directory</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {savedItems.map(item => {
                    const visitedItem = isVisited(item.id);
                    return (
                      <div
                        key={item.id}
                        style={{
                          background: 'var(--color-card)',
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-lg)',
                          padding: '1.25rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1.25rem',
                          boxShadow: 'var(--shadow-sm)',
                          opacity: visitedItem ? 0.8 : 1
                        }}
                      >
                        {/* Checkbox for Visited status */}
                        <input
                          type="checkbox"
                          checked={visitedItem}
                          onChange={() => toggleVisited(item.id, item.name)}
                          title="Mark as Visited"
                          style={{ width: '22px', height: '22px', accentColor: 'var(--color-success)', cursor: 'pointer' }}
                        />

                        <img src={item.image} alt={item.name} style={{ width: '80px', height: '70px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.25rem' }}>
                            <span className="badge badge-sky" style={{ fontSize: '0.72rem' }}>{item.category}</span>
                            {visitedItem && <span className="badge badge-navy" style={{ fontSize: '0.72rem' }}>✅ Visited</span>}
                          </div>
                          <h4 style={{ fontSize: '1.05rem', margin: 0, textDecoration: visitedItem ? 'line-through' : 'none' }}>
                            <Link to={`/details/${encodeURIComponent(item.id)}`} style={{ color: 'var(--color-navy)' }}>{item.name}</Link>
                          </h4>
                          <div style={{ fontSize: '0.82rem', color: 'var(--color-text-light)', marginTop: '0.2rem' }}>
                            {item.priceRange || 'Free'} • ⭐ {item.rating}
                          </div>
                        </div>

                        {/* Remove favorite button */}
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ color: 'var(--color-danger)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
                          onClick={() => toggleFavorite(item.id, item.name)}
                          title="Remove from Bucket List"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Saved Custom Plans */}
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--color-navy)', marginBottom: '1.25rem' }}>Saved Custom Plans</h3>

              {savedTrips.length === 0 ? (
                <div style={{ padding: '2.5rem 1rem', textAlign: 'center', background: 'var(--color-card)', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--color-border)' }}>
                  <i className="fas fa-route" style={{ fontSize: '2rem', color: 'var(--color-text-light)', marginBottom: '0.75rem' }}></i>
                  <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>No custom plans saved yet.</p>
                  <Link to="/planner" className="btn btn-secondary btn-sm">Build Itinerary</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {savedTrips.map(trip => (
                    <div
                      key={trip.id}
                      style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}
                    >
                      <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                        <span className="badge badge-amber" style={{ fontSize: '0.75rem' }}>{trip.duration.toUpperCase()}</span>
                        <button
                          type="button"
                          onClick={() => deleteTrip(trip.id)}
                          style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: '0.85rem' }}
                          title="Delete Plan"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                      <h4 style={{ fontSize: '1rem', color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                        Bathinda {trip.duration.replace('-', ' ')} Itinerary
                      </h4>
                      <div style={{ fontSize: '0.82rem', color: 'var(--color-text-light)', marginBottom: '0.75rem' }}>
                        Saved on {trip.date} • {trip.travelers} Travelers
                      </div>
                      <div className="flex-between" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-navy)', borderTop: '1px solid var(--color-border)', paddingTop: '0.5rem' }}>
                        <span>Total Est:</span>
                        <span style={{ color: 'var(--color-amber-hover)' }}>₹{trip.grandTotal?.toLocaleString('en-IN') || 0}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: INSPIRATION MASONRY GALLERY
            ========================================== */}
        <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '4.5rem' }}>
          <div className="flex-between" style={{ marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="badge badge-sky" style={{ marginBottom: '0.5rem' }}>Visual Tour</span>
              <h2 style={{ fontSize: '2.4rem', color: 'var(--color-navy)' }}>Bathinda Inspiration Gallery</h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)' }}>
                Explore high-resolution captures of historic architecture, sunset lakes, and vibrant Punjabi street life.
              </p>
            </div>

            {/* Gallery Category Filter Tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {['all', 'Historical', 'Lakes', 'Food', 'Parks'].map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-secondary btn-sm ${activeGalleryCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveGalleryCategory(cat)}
                  style={{
                    background: activeGalleryCategory === cat ? 'var(--color-sky)' : undefined,
                    color: activeGalleryCategory === cat ? 'white' : undefined,
                    borderColor: activeGalleryCategory === cat ? 'var(--color-sky)' : undefined
                  }}
                >
                  {cat === 'all' ? 'All Photos' : cat === 'Historical' ? '🏰 Historical' : cat === 'Lakes' ? '⛵ Lakes' : cat === 'Food' ? '🍲 Food & Sweets' : '🌳 Parks & Nature'}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="masonry-grid" id="masonry-gallery">
            {filteredGallery.map(photo => (
              <div
                key={photo.id}
                className="masonry-item"
                onClick={() => setActiveLightboxPhoto(photo)}
                style={{ cursor: 'pointer' }}
              >
                <img src={photo.url} alt={photo.title} loading="lazy" />
                <div className="masonry-overlay">
                  <span className="badge badge-sky" style={{ fontSize: '0.72rem', alignSelf: 'flex-start', marginBottom: '0.4rem' }}>
                    {photo.category}
                  </span>
                  <h4 style={{ color: 'white', fontSize: '1.05rem', margin: 0 }}>{photo.title}</h4>
                  <p style={{ color: '#e2e8f0', fontSize: '0.8rem', margin: '0.2rem 0 0' }}>{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal photo={activeLightboxPhoto} onClose={() => setActiveLightboxPhoto(null)} />
    </main>
  );
};
