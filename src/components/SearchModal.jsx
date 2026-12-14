import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

export const SearchModal = ({ isOpen, onClose }) => {
  const { getAllItems } = useData();
  const navigate = useNavigate();

  // Requirement 6: useState & useRef
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  const allItems = getAllItems();

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(-1);
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 50);
    }
  }, [isOpen]);

  // Requirement 2: Global and modal keyboard event listeners
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Filter items using ES6+ methods
  const cleanQuery = query.trim().toLowerCase();
  const filteredItems = cleanQuery
    ? allItems.filter(item => {
        const title = (item.name || '').toLowerCase();
        const punjabi = (item.punjabiName || '').toLowerCase();
        const desc = (item.description || '').toLowerCase();
        const category = (item.category || '').toLowerCase();
        const tags = (item.tags || []).join(' ').toLowerCase();
        return (
          title.includes(cleanQuery) ||
          punjabi.includes(cleanQuery) ||
          desc.includes(cleanQuery) ||
          category.includes(cleanQuery) ||
          tags.includes(cleanQuery)
        );
      })
    : [];

  // Handle keyboard navigation in search results
  const handleInputKeyDown = (e) => {
    if (filteredItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < filteredItems.length) {
        handleSelect(filteredItems[selectedIndex].id);
      }
    }
  };

  const handleSelect = (id) => {
    onClose();
    navigate(`/details/${encodeURIComponent(id)}`);
  };

  if (!isOpen) return null;

  return (
    <div
      className="search-modal-backdrop open"
      id="global-search-modal"
      onClick={(e) => {
        if (e.target.id === 'global-search-modal') onClose();
      }}
    >
      <div className="search-modal">
        {/* Search Input Header */}
        <div className="search-input-header">
          <i className="fas fa-search"></i>
          <input
            ref={inputRef}
            type="text"
            className="global-search-input"
            id="search-modal-input"
            placeholder="Search places, dhabas, activities, or food (e.g. Qila, Dhodha, Boating)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(-1);
            }}
            onKeyDown={handleInputKeyDown}
            autoComplete="off"
          />
          <button className="search-close-btn" onClick={onClose} aria-label="Close search">
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Search Results List */}
        <div className="search-results-list" id="search-modal-results" ref={resultsRef}>
          {!cleanQuery ? (
            <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              <p style={{ fontSize: '0.95rem' }}>Type to search Aurevia Bathinda forts, lakes, dhabas, sweets, and activities...</p>
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
                <button type="button" className="badge badge-sky" onClick={() => setQuery('Qila')}>Qila Mubarak</button>
                <button type="button" className="badge badge-amber" onClick={() => setQuery('Dhodha')}>Dhodha Sweets</button>
                <button type="button" className="badge badge-sky" onClick={() => setQuery('Lake')}>Bathinda Lakes</button>
                <button type="button" className="badge badge-amber" onClick={() => setQuery('Dhaba')}>Punjabi Dhaba</button>
              </div>
            </div>
          ) : filteredItems.length === 0 ? (
            <div style={{ padding: '2.5rem 1rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              <i className="fas fa-search" style={{ fontSize: '2rem', color: '#cbd5e1', marginBottom: '0.75rem' }}></i>
              <p>No results found for "<strong>{query}</strong>"</p>
              <p style={{ fontSize: '0.85rem', marginTop: '0.4rem' }}>Try searching for <em>Fort, Rose Garden, Chetak Park, Dhodha, or Langar</em>.</p>
            </div>
          ) : (
            filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`search-result-item ${selectedIndex === index ? 'selected' : ''}`}
                onClick={() => handleSelect(item.id)}
                role="button"
                tabIndex={0}
              >
                <img src={item.image} alt={item.name} className="search-result-thumb" />
                <div className="search-result-info">
                  <div className="search-result-title">
                    {item.name}{' '}
                    {item.punjabiName && (
                      <span style={{ fontSize: '0.82rem', color: 'var(--color-sky)', fontWeight: 500 }}>
                        ({item.punjabiName})
                      </span>
                    )}
                  </div>
                  <div className="search-result-subtitle">
                    {item.category} • {item.priceRange || 'Free'} • ⭐ {item.rating}
                  </div>
                </div>
                <i className="fas fa-chevron-right" style={{ color: 'var(--color-text-light)', fontSize: '0.85rem' }}></i>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="search-modal-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to navigate &nbsp; <kbd>Enter</kbd> to select &nbsp; <kbd>ESC</kbd> to close
          </span>
          <span id="search-match-count">
            {cleanQuery ? `${filteredItems.length} matches` : `${allItems.length} spots indexed`}
          </span>
        </div>
      </div>
    </div>
  );
};
