import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { SpotCard } from '../components/SpotCard';
import { LeafletMap } from '../components/LeafletMap';

export const ExplorePage = () => {
  const { getAllItems, loading } = useData();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL query params
  const tabParam = searchParams.get('tab') || 'all';
  const initialSearch = searchParams.get('search') || '';

  // Requirement 6 & 8: useState & Controlled Forms
  const [activeType, setActiveType] = useState(() => {
    if (tabParam === 'places' || tabParam === 'destinations') return 'destination';
    if (tabParam === 'food' || tabParam === 'eateries') return 'eatery';
    if (tabParam === 'activities') return 'activity';
    return 'all';
  });

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState(new Set());
  const [maxBudget, setMaxBudget] = useState(1000);
  const [minRating, setMinRating] = useState(0);
  const [sortOption, setSortOption] = useState('popular');
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    document.title = 'Explore Bathinda — Destinations, Dhabas & Activities | Aurevia';
  }, []);

  const allItems = getAllItems();

  // Dynamically compute available categories for active type
  const availableCategories = useMemo(() => {
    let items = allItems;
    if (activeType !== 'all') {
      items = allItems.filter(i => i.type === activeType);
    }
    return Array.from(new Set(items.map(i => i.category))).filter(Boolean);
  }, [allItems, activeType]);

  // Reset category filters when type changes
  const handleTypeChange = (type) => {
    setActiveType(type);
    setSelectedCategories(new Set());
  };

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setMaxBudget(1000);
    setMinRating(0);
    setSelectedCategories(new Set());
    setSortOption('popular');
  };

  // Filter & Sort using ES6+
  const filteredAndSortedItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = allItems.filter(item => {
      // Type Filter
      if (activeType !== 'all' && item.type !== activeType) return false;

      // Category Filter
      if (selectedCategories.size > 0 && !selectedCategories.has(item.category)) return false;

      // Budget Filter (Free is budget 0)
      const itemBudget = typeof item.budget === 'number' ? item.budget : 0;
      if (maxBudget < 1000 && itemBudget > maxBudget) return false;

      // Rating Filter
      if (minRating > 0 && (item.rating || 0) < minRating) return false;

      // Search Query
      if (query) {
        const title = (item.name || '').toLowerCase();
        const punjabi = (item.punjabiName || '').toLowerCase();
        const desc = (item.description || '').toLowerCase();
        const tags = (item.tags || []).join(' ').toLowerCase();
        if (!title.includes(query) && !punjabi.includes(query) && !desc.includes(query) && !tags.includes(query)) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    return filtered.sort((a, b) => {
      if (sortOption === 'popular') {
        return (b.reviewsCount || 0) - (a.reviewsCount || 0);
      }
      if (sortOption === 'rating') {
        return (b.rating || 0) - (a.rating || 0);
      }
      if (sortOption === 'budget_low') {
        return (a.budget || 0) - (b.budget || 0);
      }
      if (sortOption === 'name') {
        return (a.name || '').localeCompare(b.name || '');
      }
      return 0;
    });
  }, [allItems, activeType, selectedCategories, maxBudget, minRating, searchQuery, sortOption]);

  return (
    <main className="section-padding" style={{ paddingTop: '2.5rem' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span className="badge badge-sky">Directory</span>
            <span className="badge badge-amber">Interactive Discovery</span>
          </div>
          <h1 style={{ fontSize: '2.6rem', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>Explore Bathinda</h1>
          <p style={{ fontSize: '1.05rem', maxWidth: '650px' }}>
            Find historic monuments, tranquil lake promenades, authentic Punjabi eateries, and fun local activities.
          </p>
        </div>

        {/* Segmented Type Selector */}
        <div className="type-segmented-control" style={{ maxWidth: '650px', marginBottom: '2.5rem' }}>
          <button
            type="button"
            className={`segmented-btn type-tab-btn ${activeType === 'all' ? 'active' : ''}`}
            onClick={() => handleTypeChange('all')}
          >
            <i className="fas fa-th-large"></i> All Experiences
          </button>
          <button
            type="button"
            className={`segmented-btn type-tab-btn ${activeType === 'destination' ? 'active' : ''}`}
            onClick={() => handleTypeChange('destination')}
          >
            <i className="fas fa-landmark"></i> Destinations & Parks
          </button>
          <button
            type="button"
            className={`segmented-btn type-tab-btn ${activeType === 'eatery' ? 'active' : ''}`}
            onClick={() => handleTypeChange('eatery')}
          >
            <i className="fas fa-utensils"></i> Dhabas & Sweets
          </button>
          <button
            type="button"
            className={`segmented-btn type-tab-btn ${activeType === 'activity' ? 'active' : ''}`}
            onClick={() => handleTypeChange('activity')}
          >
            <i className="fas fa-hiking"></i> Activities
          </button>
        </div>

        {/* Two Column Layout */}
        <div className="explore-layout">
          {/* Left Filter Sidebar */}
          <aside className="filter-sidebar">
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-navy)' }}>
                <i className="fas fa-sliders-h" style={{ color: 'var(--color-sky)' }}></i> Filters
              </h3>
              <button
                type="button"
                id="clear-filters-btn"
                onClick={handleResetFilters}
                style={{ fontSize: '0.82rem', color: 'var(--color-sky-hover)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Reset All
              </button>
            </div>

            {/* Keyword Search Filter */}
            <div className="filter-group">
              <label className="filter-title" htmlFor="explore-search-input">Search Keyword</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  id="explore-search-input"
                  className="newsletter-input"
                  style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                  placeholder="e.g. Fort, Lake, Dhodha..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <i className="fas fa-search" style={{ position: 'absolute', right: '12px', top: '12px', color: 'var(--color-text-light)' }}></i>
              </div>
            </div>

            {/* Budget Range Slider (Requirement 8) */}
            <div className="filter-group">
              <div className="filter-title">
                <span>Max Budget (₹)</span>
                <span style={{ color: 'var(--color-sky-hover)', fontWeight: 700 }}>
                  {maxBudget >= 1000 ? '₹1,000+' : `₹${maxBudget}`}
                </span>
              </div>
              <input
                type="range"
                id="budget-slider"
                className="custom-range"
                min="0"
                max="1000"
                step="50"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
              />
              <div className="flex-between" style={{ fontSize: '0.78rem', color: 'var(--color-text-light)', marginTop: '0.35rem' }}>
                <span>Free (₹0)</span>
                <span>₹500</span>
                <span>₹1,000+</span>
              </div>
            </div>

            {/* Rating Filter Dropdown */}
            <div className="filter-group">
              <label className="filter-title" htmlFor="rating-filter">Minimum Rating</label>
              <select
                id="rating-filter"
                className="newsletter-input"
                style={{ width: '100%', background: '#f8fafc', color: 'var(--color-text-main)' }}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
              >
                <option value="0">All Ratings (⭐ Any)</option>
                <option value="4.0">⭐ 4.0 and above</option>
                <option value="4.5">⭐ 4.5 and above</option>
                <option value="4.8">⭐ 4.8+ Top Rated</option>
              </select>
            </div>

            {/* Category Checkboxes */}
            <div className="filter-group">
              <div className="filter-title">Categories</div>
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {availableCategories.map(cat => (
                  <label
                    key={cat}
                    className="filter-checkbox-label"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.9rem', cursor: 'pointer', color: 'var(--color-text-muted)' }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.has(cat)}
                      onChange={() => handleCategoryToggle(cat)}
                      style={{ accentColor: 'var(--color-sky)' }}
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <section>
            {/* Top Results Bar */}
            <div className="flex-between" style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ fontWeight: 600, color: 'var(--color-navy)', fontSize: '0.95rem' }}>
                Showing {filteredAndSortedItems.length} of {allItems.length} experiences in Bathinda
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button
                  type="button"
                  id="toggle-map-btn"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowMap(prev => !prev)}
                >
                  <i className={`fas fa-${showMap ? 'th' : 'map-marked-alt'}`}></i>
                  <span>{showMap ? 'Hide Map View' : 'Show Map View'}</span>
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <label htmlFor="sort-select" style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', fontWeight: 600 }}>Sort:</label>
                  <select
                    id="sort-select"
                    className="newsletter-input"
                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: '#f8fafc', color: 'var(--color-text-main)' }}
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                  >
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="budget_low">Budget: Low to High</option>
                    <option value="name">Alphabetical (A-Z)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Interactive Leaflet Map */}
            {showMap && (
              <div style={{ marginBottom: '2rem', background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '1rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ marginBottom: '0.75rem', fontWeight: 700, color: 'var(--color-navy)', fontSize: '0.95rem' }}>
                  <i className="fas fa-map-pin" style={{ color: 'var(--color-sky)' }}></i> Interactive Bathinda Map Pins
                </div>
                <LeafletMap items={filteredAndSortedItems} height="380px" />
              </div>
            )}

            {/* Cards Grid */}
            {loading ? (
              <div className="loading-spinner-container">
                <i className="fas fa-spinner loading-spinner"></i>
                <p>Loading Bathinda experiences...</p>
              </div>
            ) : filteredAndSortedItems.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', padding: '4rem 1.5rem', textAlign: 'center', background: 'var(--color-card)', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--color-border)' }}>
                <i className="fas fa-search-location" style={{ fontSize: '3rem', color: 'var(--color-sky)', marginBottom: '1rem' }}></i>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>No matching Bathinda spots found</h3>
                <p style={{ marginBottom: '1.5rem' }}>Try adjusting your filters, budget slider, or search term.</p>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetFilters}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid-3" id="explore-grid">
                {filteredAndSortedItems.map(item => (
                  <SpotCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};
