// Aurevia Bathinda — Global Application Controller & Utilities
window.AureviaApp = (function() {
  const STORAGE_KEYS = {
    FAVORITES: 'aurevia_bathinda_favorites',
    VISITED: 'aurevia_bathinda_visited',
    SAVED_TRIPS: 'aurevia_bathinda_saved_trips',
    CUSTOM_REVIEWS: 'aurevia_bathinda_custom_reviews'
  };

  // Get raw data from window.BATHINDA_DATA or fetch if missing
  async function getData() {
    if (window.BATHINDA_DATA) {
      return window.BATHINDA_DATA;
    }
    try {
      const response = await fetch('data/data.json');
      const data = await response.json();
      window.BATHINDA_DATA = data;
      return data;
    } catch (e) {
      console.warn('Fallback: Unable to fetch data.json, returning empty structure', e);
      return { destinations: [], eateries: [], activities: [], itineraries: [], gallery: [], faqs: [] };
    }
  }

  async function getAllItems() {
    const data = await getData();
    const dests = data.destinations || [];
    const eats = data.eateries || [];
    const acts = data.activities || [];
    return [...dests, ...eats, ...acts];
  }

  async function getItemById(id) {
    const all = await getAllItems();
    return all.find(item => item.id === id) || null;
  }

  // --- LocalStorage Favorites / Bucket List (with backwards compatibility) ---
  function getFavorites() {
    try {
      const current = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      if (current) return JSON.parse(current);
      const legacy = localStorage.getItem('yatra_bathinda_favorites');
      if (legacy) {
        const parsed = JSON.parse(legacy);
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(parsed));
        return parsed;
      }
      return [];
    } catch (e) {
      return [];
    }
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }

  function toggleFavorite(id, spotName) {
    const favs = getFavorites();
    const index = favs.indexOf(id);
    let isAdded = false;

    if (index > -1) {
      favs.splice(index, 1);
      isAdded = false;
      showToast(`${spotName || 'Spot'} removed from Bucket List`, 'warning');
    } else {
      favs.push(id);
      isAdded = true;
      showToast(`${spotName || 'Spot'} saved to Bucket List! ❤️`, 'success');
    }

    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favs));
    window.dispatchEvent(new CustomEvent('favoritesUpdated', { detail: { id, isAdded, favorites: favs } }));
    
    // Update all matching heart buttons in DOM
    document.querySelectorAll(`[data-fav-id="${id}"]`).forEach(btn => {
      btn.classList.toggle('active', isAdded);
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = isAdded ? 'fas fa-heart text-danger' : 'far fa-heart';
      }
    });

    return isAdded;
  }

  // --- Visited State ---
  function getVisited() {
    try {
      const current = localStorage.getItem(STORAGE_KEYS.VISITED);
      if (current) return JSON.parse(current);
      const legacy = localStorage.getItem('yatra_bathinda_visited');
      if (legacy) {
        const parsed = JSON.parse(legacy);
        localStorage.setItem(STORAGE_KEYS.VISITED, JSON.stringify(parsed));
        return parsed;
      }
      return [];
    } catch (e) {
      return [];
    }
  }

  function toggleVisited(id) {
    const visited = getVisited();
    const idx = visited.indexOf(id);
    let isNowVisited = false;
    if (idx > -1) {
      visited.splice(idx, 1);
      isNowVisited = false;
      showToast('Marked as not visited yet', 'info');
    } else {
      visited.push(id);
      isNowVisited = true;
      showToast('Great! Marked as Visited! 🎉', 'success');
    }
    localStorage.setItem(STORAGE_KEYS.VISITED, JSON.stringify(visited));
    window.dispatchEvent(new CustomEvent('visitedUpdated', { detail: { id, isNowVisited, visited } }));
    return isNowVisited;
  }

  // --- Saved Trips / Plans ---
  function getSavedTrips() {
    try {
      const current = localStorage.getItem(STORAGE_KEYS.SAVED_TRIPS);
      if (current) return JSON.parse(current);
      const legacy = localStorage.getItem('yatra_bathinda_saved_trips');
      if (legacy) {
        const parsed = JSON.parse(legacy);
        localStorage.setItem(STORAGE_KEYS.SAVED_TRIPS, JSON.stringify(parsed));
        return parsed;
      }
      return [];
    } catch (e) {
      return [];
    }
  }

  function saveTrip(trip) {
    const trips = getSavedTrips();
    trips.unshift(trip);
    localStorage.setItem(STORAGE_KEYS.SAVED_TRIPS, JSON.stringify(trips));
    showToast('Itinerary saved to My Plans! ✈️', 'success');
    window.dispatchEvent(new CustomEvent('tripsUpdated', { detail: { trips } }));
  }

  function deleteTrip(tripId) {
    let trips = getSavedTrips();
    trips = trips.filter(t => t.id !== tripId);
    localStorage.setItem(STORAGE_KEYS.SAVED_TRIPS, JSON.stringify(trips));
    showToast('Plan removed', 'warning');
    window.dispatchEvent(new CustomEvent('tripsUpdated', { detail: { trips } }));
  }

  // --- Custom Reviews ---
  function getCustomReviews(spotId) {
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_REVIEWS) || localStorage.getItem('yatra_bathinda_custom_reviews') || '{}');
      return all[spotId] || [];
    } catch (e) {
      return [];
    }
  }

  function addReview(spotId, review) {
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_REVIEWS) || localStorage.getItem('yatra_bathinda_custom_reviews') || '{}');
      if (!all[spotId]) all[spotId] = [];
      all[spotId].unshift(review);
      localStorage.setItem(STORAGE_KEYS.CUSTOM_REVIEWS, JSON.stringify(all));
      showToast('Thank you! Your review has been posted.', 'success');
      return all[spotId];
    } catch (e) {
      return [];
    }
  }

  // --- Toast Notifications ---
  function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconClass = 'fas fa-info-circle';
    if (type === 'success') iconClass = 'fas fa-check-circle';
    if (type === 'warning') iconClass = 'fas fa-exclamation-triangle';
    if (type === 'danger') iconClass = 'fas fa-times-circle';

    toast.innerHTML = `
      <i class="${iconClass}"></i>
      <span style="flex: 1;">${message}</span>
      <button style="color: rgba(255,255,255,0.7); font-size: 0.8rem; margin-left: 0.5rem;" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(50px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }
    }, duration);
  }

  // --- Speech Synthesis / Audio Guide ---
  let activeUtterance = null;
  function speakText(text, onStart, onEnd) {
    if (!('speechSynthesis' in window)) {
      showToast('Audio narration is not supported by your browser.', 'warning');
      return false;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      if (activeUtterance) {
        activeUtterance = null;
        if (onEnd) onEnd();
        return false;
      }
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    
    // Pick an English voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang && (v.lang.includes('en-IN') || v.lang.includes('en-GB') || v.lang.includes('en-US')));
    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.onstart = () => {
      activeUtterance = utterance;
      if (onStart) onStart();
    };

    utterance.onend = () => {
      activeUtterance = null;
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      activeUtterance = null;
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      activeUtterance = null;
    }
  }

  // Stop audio on page leave
  window.addEventListener('beforeunload', stopSpeaking);

  // --- Reusable HTML Card Generator ---
  function renderSpotCard(item) {
    const isFav = isFavorite(item.id);
    const detailUrl = `details.html?spot=${encodeURIComponent(item.id)}`;
    
    return `
      <article class="spot-card" id="card-${item.id}">
        <div class="spot-image-wrapper">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="spot-category-badge">${item.category}</span>
          <button 
            class="spot-fav-btn ${isFav ? 'active' : ''}" 
            data-fav-id="${item.id}" 
            title="${isFav ? 'Remove from Saved' : 'Save to Bucket List'}"
            onclick="event.preventDefault(); window.AureviaApp.toggleFavorite('${item.id}', '${item.name.replace(/'/g, "\\'")}');">
            <i class="${isFav ? 'fas fa-heart' : 'far fa-heart'}"></i>
          </button>
        </div>

        <div class="spot-content">
          <div class="spot-meta">
            <div class="spot-rating">
              <i class="fas fa-star"></i>
              <span>${item.rating}</span>
              <span style="color: var(--color-text-light); font-weight: 400;">(${item.reviewsCount || 50})</span>
            </div>
            <div class="spot-location">
              <i class="fas fa-map-marker-alt"></i>
              <span>${item.location || 'Bathinda'}</span>
            </div>
          </div>

          <h3 class="spot-title"><a href="${detailUrl}">${item.name}</a></h3>
          <div class="spot-punjabi">${item.punjabiName || ''}</div>
          <p class="spot-desc">${item.description || item.tagline}</p>

          <div class="spot-footer">
            <div class="spot-price-info">
              <span class="spot-price-label">Estimated Cost</span>
              <span class="spot-price-val">${item.priceRange || 'Free'}</span>
            </div>
            <a href="${detailUrl}" class="btn btn-secondary btn-sm">
              <span>View Details</span>
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // --- Global Search Setup (Ctrl+K) ---
  function initGlobalSearch() {
    const modal = document.getElementById('global-search-modal');
    const input = document.getElementById('search-modal-input');
    const resultsContainer = document.getElementById('search-modal-results');
    const matchCount = document.getElementById('search-match-count');
    const closeBtn = document.getElementById('close-search-btn');
    const openBtn = document.getElementById('open-search-btn');

    let selectedIndex = -1;

    function openModal() {
      if (!modal) return;
      modal.classList.add('open');
      selectedIndex = -1;
      if (input) {
        input.value = '';
        input.focus();
        renderSearchResults('');
      }
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('open');
      selectedIndex = -1;
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal && modal.classList.contains('open')) {
          closeModal();
        } else {
          openModal();
        }
      } else if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        closeModal();
      } else if (modal && modal.classList.contains('open')) {
        const items = resultsContainer ? resultsContainer.querySelectorAll('.search-result-item') : [];
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (items.length > 0) {
            selectedIndex = (selectedIndex + 1) % items.length;
            updateSelectedSearchItem(items);
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (items.length > 0) {
            selectedIndex = (selectedIndex - 1 + items.length) % items.length;
            updateSelectedSearchItem(items);
          }
        } else if (e.key === 'Enter') {
          if (selectedIndex >= 0 && items[selectedIndex]) {
            e.preventDefault();
            items[selectedIndex].click();
          }
        }
      }
    });

    function updateSelectedSearchItem(items) {
      items.forEach((it, idx) => {
        it.classList.toggle('selected', idx === selectedIndex);
        if (idx === selectedIndex) {
          it.scrollIntoView({ block: 'nearest' });
        }
      });
    }

    async function renderSearchResults(query) {
      if (!resultsContainer) return;
      selectedIndex = -1;
      const cleanQuery = query.trim().toLowerCase();
      const allItems = await getAllItems();

      if (!cleanQuery) {
        resultsContainer.innerHTML = `
          <div style="padding: 1.5rem; text-align: center; color: var(--color-text-muted);">
            <p style="font-size: 0.95rem;">Type to search Aurevia Bathinda forts, lakes, dhabas, sweets, and activities...</p>
            <div style="display: flex; gap: 0.5rem; justify-content: center; margin-top: 1rem; flex-wrap: wrap;">
              <button class="badge badge-sky" onclick="document.getElementById('search-modal-input').value='Qila'; document.getElementById('search-modal-input').dispatchEvent(new Event('input'));">Qila Mubarak</button>
              <button class="badge badge-amber" onclick="document.getElementById('search-modal-input').value='Dhodha'; document.getElementById('search-modal-input').dispatchEvent(new Event('input'));">Dhodha Sweets</button>
              <button class="badge badge-sky" onclick="document.getElementById('search-modal-input').value='Lake'; document.getElementById('search-modal-input').dispatchEvent(new Event('input'));">Bathinda Lakes</button>
              <button class="badge badge-amber" onclick="document.getElementById('search-modal-input').value='Dhaba'; document.getElementById('search-modal-input').dispatchEvent(new Event('input'));">Punjabi Dhaba</button>
            </div>
          </div>
        `;
        if (matchCount) matchCount.textContent = `${allItems.length} spots indexed`;
        return;
      }

      const matches = allItems.filter(item => {
        const title = (item.name || '').toLowerCase();
        const punjabi = (item.punjabiName || '').toLowerCase();
        const desc = (item.description || '').toLowerCase();
        const category = (item.category || '').toLowerCase();
        const tags = (item.tags || []).join(' ').toLowerCase();
        return title.includes(cleanQuery) || punjabi.includes(cleanQuery) || desc.includes(cleanQuery) || category.includes(cleanQuery) || tags.includes(cleanQuery);
      });

      if (matchCount) matchCount.textContent = `${matches.length} matches found`;

      if (matches.length === 0) {
        resultsContainer.innerHTML = `
          <div style="padding: 2.5rem 1rem; text-align: center; color: var(--color-text-muted);">
            <i class="fas fa-search" style="font-size: 2rem; color: #cbd5e1; margin-bottom: 0.75rem;"></i>
            <p>No results found for "<strong>${escapeHtml(query)}</strong>"</p>
            <p style="font-size: 0.85rem; margin-top: 0.4rem;">Try searching for <em>Fort, Rose Garden, Chetak Park, Dhodha, or Langar</em>.</p>
          </div>
        `;
        return;
      }

      resultsContainer.innerHTML = matches.map(item => `
        <a href="details.html?spot=${encodeURIComponent(item.id)}" class="search-result-item">
          <img src="${item.image}" alt="${item.name}" class="search-result-thumb" />
          <div class="search-result-info">
            <div class="search-result-title">${item.name} <span style="font-size: 0.82rem; color: var(--color-sky); font-weight: 500;">(${item.punjabiName || ''})</span></div>
            <div class="search-result-subtitle">${item.category} • ${item.priceRange || 'Free'} • ⭐ ${item.rating}</div>
          </div>
          <i class="fas fa-chevron-right" style="color: var(--color-text-light); font-size: 0.85rem;"></i>
        </a>
      `).join('');
    }

    if (input) {
      input.addEventListener('input', (e) => {
        renderSearchResults(e.target.value);
      });
    }
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Initialize on page load
  document.addEventListener('DOMContentLoaded', () => {
    initGlobalSearch();
  });

  return {
    getData,
    getAllItems,
    getItemById,
    getFavorites,
    isFavorite,
    toggleFavorite,
    getVisited,
    toggleVisited,
    getSavedTrips,
    saveTrip,
    deleteTrip,
    getCustomReviews,
    addReview,
    showToast,
    speakText,
    stopSpeaking,
    renderSpotCard
  };
})();

// Alias for backwards compatibility
window.YatraApp = window.AureviaApp;

