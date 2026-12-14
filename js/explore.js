// Aurevia Bathinda — Explore Page Logic
document.addEventListener('DOMContentLoaded', async () => {
  const app = window.AureviaApp || window.YatraApp;
  const data = await app.getData();
  const allItems = await app.getAllItems();

  // DOM Elements
  const tabButtons = document.querySelectorAll('.type-tab-btn');
  const searchInput = document.getElementById('explore-search-input');
  const categoryFilterContainer = document.getElementById('category-filter-list');
  const budgetSlider = document.getElementById('budget-slider');
  const budgetDisplay = document.getElementById('budget-display-val');
  const ratingFilter = document.getElementById('rating-filter');
  const sortSelect = document.getElementById('sort-select');
  const gridContainer = document.getElementById('explore-grid');
  const resultsCounter = document.getElementById('results-counter');
  const clearFiltersBtn = document.getElementById('clear-filters-btn');
  const toggleMapBtn = document.getElementById('toggle-map-btn');
  const mapContainer = document.getElementById('explore-map-wrapper');

  let activeType = 'all'; // 'all', 'destination', 'eatery', 'activity'
  let selectedCategories = new Set();
  let maxBudget = 1000;
  let minRating = 0;
  let currentSort = 'popular';
  let mapInstance = null;
  let markersLayer = null;

  // Check URL query parameters (e.g. ?tab=places or ?tab=food or ?tab=activities or ?search=qila)
  const urlParams = new URLSearchParams(window.location.search);
  const tabParam = urlParams.get('tab');
  const searchParam = urlParams.get('search');

  if (tabParam) {
    if (tabParam === 'places' || tabParam === 'destinations') activeType = 'destination';
    else if (tabParam === 'food' || tabParam === 'eateries') activeType = 'eatery';
    else if (tabParam === 'activities') activeType = 'activity';
  }

  if (searchParam && searchInput) {
    searchInput.value = searchParam;
  }

  // Set active tab button
  tabButtons.forEach(btn => {
    const type = btn.dataset.type;
    btn.classList.toggle('active', type === activeType);
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeType = btn.dataset.type;
      renderCategoryFilters();
      applyFiltersAndRender();
    });
  });

  // Render Category Checkbox Filters dynamically based on activeType
  function renderCategoryFilters() {
    if (!categoryFilterContainer) return;
    
    let itemsToScan = allItems;
    if (activeType !== 'all') {
      itemsToScan = allItems.filter(i => i.type === activeType);
    }

    const categories = Array.from(new Set(itemsToScan.map(i => i.category))).filter(Boolean);
    selectedCategories.clear();

    categoryFilterContainer.innerHTML = categories.map(cat => `
      <label class="filter-checkbox-label" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; font-size: 0.9rem; cursor: pointer; color: var(--color-text-muted);">
        <input type="checkbox" value="${cat}" class="cat-checkbox" style="accent-color: var(--color-sky);" />
        <span>${cat}</span>
      </label>
    `).join('');

    categoryFilterContainer.querySelectorAll('.cat-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        if (e.target.checked) selectedCategories.add(e.target.value);
        else selectedCategories.delete(e.target.value);
        applyFiltersAndRender();
      });
    });
  }

  // Budget Slider
  if (budgetSlider && budgetDisplay) {
    budgetSlider.addEventListener('input', (e) => {
      maxBudget = parseInt(e.target.value, 10);
      budgetDisplay.textContent = maxBudget >= 1000 ? '₹1,000+' : `₹${maxBudget}`;
      applyFiltersAndRender();
    });
  }

  // Rating Filter
  if (ratingFilter) {
    ratingFilter.addEventListener('change', (e) => {
      minRating = parseFloat(e.target.value) || 0;
      applyFiltersAndRender();
    });
  }

  // Search Input
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      applyFiltersAndRender();
    });
  }

  // Sort Select
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      applyFiltersAndRender();
    });
  }

  // Clear Filters
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (budgetSlider) {
        budgetSlider.value = 1000;
        maxBudget = 1000;
        if (budgetDisplay) budgetDisplay.textContent = '₹1,000+';
      }
      if (ratingFilter) ratingFilter.value = '0';
      minRating = 0;
      selectedCategories.clear();
      renderCategoryFilters();
      applyFiltersAndRender();
    });
  }

  // Filter & Render
  function applyFiltersAndRender() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();

    let filtered = allItems.filter(item => {
      // Type Tab Filter
      if (activeType !== 'all' && item.type !== activeType) return false;

      // Category Filter
      if (selectedCategories.size > 0 && !selectedCategories.has(item.category)) return false;

      // Budget Filter (Free = 0)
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
    if (currentSort === 'popular') {
      filtered.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0));
    } else if (currentSort === 'rating') {
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (currentSort === 'budget_low') {
      filtered.sort((a, b) => (a.budget || 0) - (b.budget || 0));
    } else if (currentSort === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (resultsCounter) {
      resultsCounter.textContent = `Showing ${filtered.length} of ${allItems.length} experiences in Bathinda`;
    }

    if (!gridContainer) return;

    if (filtered.length === 0) {
      gridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 4rem 1.5rem; text-align: center; background: var(--color-card); border-radius: var(--radius-xl); border: 1px dashed var(--color-border);">
          <i class="fas fa-search-location" style="font-size: 3rem; color: var(--color-sky); margin-bottom: 1rem;"></i>
          <h3 style="font-size: 1.35rem; margin-bottom: 0.5rem;">No matching Bathinda spots found</h3>
          <p style="margin-bottom: 1.5rem;">Try adjusting your filters, budget slider, or search term.</p>
          <button class="btn btn-secondary btn-sm" onclick="document.getElementById('clear-filters-btn').click();">Reset All Filters</button>
        </div>
      `;
    } else {
      gridContainer.innerHTML = filtered.map(item => app.renderSpotCard(item)).join('');
    }

    // Update Map Pins if map is active
    updateMapPins(filtered);
  }

  // Interactive Leaflet Map Toggle & Rendering
  function initMap() {
    if (mapInstance || typeof L === 'undefined') return;
    
    const bathindaCoords = [30.2110, 74.9455];
    mapInstance = L.map('explore-map').setView(bathindaCoords, 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(mapInstance);

    markersLayer = L.layerGroup().addTo(mapInstance);
  }

  function updateMapPins(items) {
    if (!mapInstance || !markersLayer || typeof L === 'undefined') return;
    markersLayer.clearLayers();

    const validItems = (items || []).filter(item => item.coordinates && item.coordinates.length === 2);

    validItems.forEach(item => {
      const isDestination = item.type === 'destination';
      const isEatery = item.type === 'eatery';
      
      const pinColor = isDestination ? '#0ea5e9' : (isEatery ? '#f59e0b' : '#10b981');
      const iconHtml = `
        <div style="background: ${pinColor}; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.3); border: 2px solid white;">
          <i class="${isDestination ? 'fas fa-landmark' : (isEatery ? 'fas fa-utensils' : 'fas fa-hiking')}" style="font-size: 14px;"></i>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: iconHtml,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -18]
      });

      const popupContent = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 180px;">
          <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 90px; object-fit: cover; border-radius: 6px; margin-bottom: 6px;" />
          <h4 style="margin: 0 0 2px; font-size: 0.95rem; font-weight: 700; color: #0b132b;">${item.name}</h4>
          <div style="font-size: 0.8rem; color: #64748b; margin-bottom: 6px;">${item.category} • ⭐ ${item.rating}</div>
          <a href="details.html?spot=${encodeURIComponent(item.id)}" style="display: block; text-align: center; background: #0ea5e9; color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: 600; text-decoration: none;">View Spot</a>
        </div>
      `;

      L.marker(item.coordinates, { icon: customIcon })
        .bindPopup(popupContent)
        .addTo(markersLayer);
    });

    if (validItems.length > 0) {
      const bounds = L.latLngBounds(validItems.map(i => i.coordinates));
      mapInstance.fitBounds(bounds, { padding: [40, 40] });
    }
  }

  if (toggleMapBtn && mapContainer) {
    toggleMapBtn.addEventListener('click', () => {
      const isHidden = mapContainer.style.display === 'none' || !mapContainer.style.display;
      if (isHidden) {
        mapContainer.style.display = 'block';
        toggleMapBtn.innerHTML = `<i class="fas fa-th"></i> <span>Hide Map View</span>`;
        initMap();
        applyFiltersAndRender();
        setTimeout(() => {
          if (mapInstance) mapInstance.invalidateSize();
        }, 200);
      } else {
        mapContainer.style.display = 'none';
        toggleMapBtn.innerHTML = `<i class="fas fa-map-marked-alt"></i> <span>Show Map View</span>`;
      }
    });
  }

  // Initial render
  renderCategoryFilters();
  applyFiltersAndRender();
});

