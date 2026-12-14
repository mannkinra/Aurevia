import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { SpotCard } from '../components/SpotCard';

export const HomePage = () => {
  const { destinations, eateries, loading } = useData();
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Aurevia — Discover Historic Bathinda | Smart Tourism Guide';
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchInput.trim())}`);
    }
  };

  const popularDestinations = destinations.filter(d => d.popular).slice(0, 3);
  const featuredEateries = eateries.slice(0, 3);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-badge">
            <i className="fas fa-landmark"></i> Heart of Malwa • City of Lakes
          </div>

          <h1 className="hero-title">
            Explore Historic <span className="accent">Bathinda</span>
          </h1>

          <p className="hero-subtitle">
            Ancient forts of Razia Sultana, glowing thermal lake promenades, blooming rose gardens, and legendary Punjabi dhabas.
          </p>

          {/* Controlled Hero Search Box (Requirement 8) */}
          <form className="hero-search-box" onSubmit={handleHeroSearch}>
            <i className="fas fa-search" style={{ color: 'var(--color-sky)', fontSize: '1.2rem', marginLeft: '0.5rem' }}></i>
            <input
              type="text"
              id="home-search-input"
              placeholder="Search Qila Mubarak, Thermal Lake, Dhodha sweet, or Chetak Park..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary">
              <span>Explore</span>
              <i className="fas fa-arrow-right"></i>
            </button>
          </form>

          {/* Quick Filter Tags */}
          <div className="quick-tags-container">
            <span style={{ fontWeight: 600 }}>Popular Searches:</span>
            <Link to="/explore?search=Qila" className="quick-tag-pill">🏰 Qila Mubarak</Link>
            <Link to="/explore?search=Lake" className="quick-tag-pill">⛵ Bathinda Lake</Link>
            <Link to="/explore?search=Rose" className="quick-tag-pill">🌹 Rose Garden</Link>
            <Link to="/explore?search=Chetak" className="quick-tag-pill">🌳 Chetak Park</Link>
            <Link to="/explore?search=Dhodha" className="quick-tag-pill">🍯 Dhodha Sweets</Link>
            <Link to="/explore?search=Damdama" className="quick-tag-pill">✨ Damdama Sahib</Link>
          </div>
        </div>
      </section>

      {/* Key Malwa Highlights Bar */}
      <section style={{ background: 'var(--color-navy)', color: 'white', padding: '2rem 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container">
          <div className="grid-4" style={{ textAlign: 'center' }}>
            <div style={{ padding: '0.75rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-amber)', fontFamily: 'var(--font-heading)' }}>1,400+ Yrs</div>
              <div style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>Historic Fort Heritage</div>
            </div>
            <div style={{ padding: '0.75rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-sky)', fontFamily: 'var(--font-heading)' }}>3 Scenic Lakes</div>
              <div style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>Speedboating & Sunsets</div>
            </div>
            <div style={{ padding: '0.75rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-amber)', fontFamily: 'var(--font-heading)' }}>45+ Yrs</div>
              <div style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>Legendary Malwa Dhabas</div>
            </div>
            <div style={{ padding: '0.75rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#10b981', fontFamily: 'var(--font-heading)' }}>Oct – Mar</div>
              <div style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>Best Visiting Season</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Story */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center' }}>
            <div>
              <span className="badge badge-sky" style={{ marginBottom: '0.75rem' }}>The Pride of Punjab</span>
              <h2 style={{ fontSize: '2.4rem', marginBottom: '1.25rem', color: 'var(--color-navy)' }}>
                Where Ancient Legends Meet Modern Lakeside Charm
              </h2>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Bathinda is one of the oldest cities in Southern Punjab, steeped in historic lore. From the colossal red-brick ramparts of <strong>Qila Mubarak</strong> where India's first female sultan, <strong>Razia Sultana</strong>, reigned and was imprisoned, to the 5th Sikh Takht at <strong>Damdama Sahib</strong>, this city embodies resilience, courage, and soulful hospitality.
              </p>
              <p style={{ fontSize: '1.02rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                Today, enjoy scenic sunset boat rides across the vast thermal lakes, walk amidst 100+ rose varieties, feast on authentic slow-cooked Dal Makhani, and pack original caramelized Dhodha sweets.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/explore" className="btn btn-primary">Explore All Spots</Link>
                <Link to="/about" className="btn btn-secondary">Read City Heritage</Link>
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              <img
                src="/assets/images/qila_mubarak.jpg"
                alt="Qila Mubarak Bathinda Fort"
                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%', height: '380px', objectFit: 'cover' }}
              />
              <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', background: 'var(--color-navy)', color: 'white', padding: '1.25rem 1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', maxWidth: '260px' }}>
                <div style={{ color: 'var(--color-amber)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Razia Sultana Fort</div>
                <div style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>Standing tall since the 6th Century CE in the city center.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Highlights Grid */}
      <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="badge badge-amber" style={{ marginBottom: '0.5rem' }}>Curated Highlights</span>
              <h2 style={{ fontSize: '2.2rem', color: 'var(--color-navy)' }}>Must-Visit Bathinda Attractions</h2>
            </div>
            <Link to="/explore" className="btn btn-secondary">
              <span>View All Experiences</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          {loading ? (
            <div className="loading-spinner-container">
              <i className="fas fa-spinner loading-spinner"></i>
              <p>Loading attractions...</p>
            </div>
          ) : (
            <div className="grid-3" id="home-popular-spots-grid">
              {popularDestinations.map(item => (
                <SpotCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Malwa Food Teaser */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem' }}>
            <span className="badge badge-sky" style={{ marginBottom: '0.5rem' }}>Flavours of Malwa</span>
            <h2 style={{ fontSize: '2.2rem', color: 'var(--color-navy)', marginBottom: '0.75rem' }}>Legendary Food & Sweet Treats</h2>
            <p style={{ fontSize: '1.05rem' }}>From rustic roadside dhabas serving makhan-loaded rotis to centuries-old sweet shops crafting pure Desi Ghee Dhodha fudge.</p>
          </div>

          {loading ? (
            <div className="loading-spinner-container">
              <i className="fas fa-spinner loading-spinner"></i>
              <p>Loading eateries...</p>
            </div>
          ) : (
            <div className="grid-3" id="home-food-grid">
              {featuredEateries.map(item => (
                <SpotCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trip Planner CTA */}
      <section style={{ background: 'linear-gradient(135deg, var(--color-navy), #1c2541)', color: 'white', padding: '5rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: '800px' }}>
          <span className="badge badge-amber" style={{ marginBottom: '1rem' }}>Smart Trip Wizard</span>
          <h2 style={{ fontSize: '2.8rem', marginBottom: '1.25rem', color: 'white' }}>Plan Your Personalized Bathinda Trip in 4 Simple Steps</h2>
          <p style={{ fontSize: '1.15rem', color: '#cbd5e1', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Choose your favorite attractions, pick transport & dining preferences, calculate your exact live budget in Rupees, and get a timed itinerary ready to print or save.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/planner" className="btn btn-primary btn-lg">
              <i className="fas fa-magic"></i> Launch Trip Planner
            </Link>
            <Link to="/favorites" className="btn btn-secondary btn-lg" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
              <i className="fas fa-heart"></i> View Inspiration Gallery
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
