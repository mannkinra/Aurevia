// Aurevia Bathinda — Favorites (Bucket List) & Inspiration Gallery Logic
document.addEventListener('DOMContentLoaded', async () => {
  const app = window.AureviaApp || window.YatraApp;
  const allItems = await app.getAllItems();
  const data = await app.getData();
  const galleryItems = data.gallery || [];

  // DOM Elements
  const bucketListContainer = document.getElementById('bucket-list-items');
  const savedTripsContainer = document.getElementById('saved-trips-list');
  const totalSavedCountEl = document.getElementById('total-saved-count');
  const visitedCountEl = document.getElementById('visited-count');
  const visitedProgressBar = document.getElementById('visited-progress-bar');
  const totalEstBudgetEl = document.getElementById('total-est-budget');
  const clearAllFavsBtn = document.getElementById('clear-all-favs-btn');

  const galleryContainer = document.getElementById('masonry-gallery');
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');

  // Lightbox Elements
  const lightboxModal = document.getElementById('gallery-lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxLink = document.getElementById('lightbox-spot-link');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

  let activeGalleryCategory = 'all';
  let activeLightboxIndex = 0;
  let currentFilteredGallery = galleryItems;

  // --- Render Bucket List ---
  function renderBucketList() {
    const favIds = app.getFavorites();
    const visitedIds = app.getVisited();

    const savedItems = favIds.map(id => allItems.find(i => i.id === id)).filter(Boolean);

    // Update Metrics
    const totalCount = savedItems.length;
    const visitedCount = savedItems.filter(i => visitedIds.includes(i.id)).length;
    const visitedPct = totalCount > 0 ? (visitedCount / totalCount) * 100 : 0;

    let totalBudget = 0;
    savedItems.forEach(i => {
      if (typeof i.budget === 'number') totalBudget += i.budget;
    });

    if (totalSavedCountEl) totalSavedCountEl.textContent = totalCount;
    if (visitedCountEl) visitedCountEl.textContent = `${visitedCount} of ${totalCount} visited (${Math.round(visitedPct)}%)`;
    if (visitedProgressBar) visitedProgressBar.style.width = `${visitedPct}%`;
    if (totalEstBudgetEl) totalEstBudgetEl.textContent = `₹${totalBudget.toLocaleString('en-IN')}`;

    if (!bucketListContainer) return;

    if (savedItems.length === 0) {
      bucketListContainer.innerHTML = `
        <div style="padding: 3.5rem 1.5rem; text-align: center; background: var(--color-card); border-radius: var(--radius-xl); border: 1px dashed var(--color-border);">
          <i class="far fa-heart" style="font-size: 3rem; color: #cbd5e1; margin-bottom: 1rem;"></i>
          <h3 style="font-size: 1.35rem; margin-bottom: 0.5rem; color: var(--color-navy);">Your Bucket List is Empty</h3>
          <p style="margin-bottom: 1.5rem; max-width: 450px; margin-left: auto; margin-right: auto;">
            Explore Bathinda's ancient forts, peaceful lakes, and mouth-watering dhabas on Aurevia, and click the ♡ button to save them here.
          </p>
          <a href="explore.html" class="btn btn-primary">Discover Bathinda Spots</a>
        </div>
      `;
      return;
    }

    bucketListContainer.innerHTML = savedItems.map(item => {
      const isVisited = visitedIds.includes(item.id);
      return `
        <div class="bucket-list-item-card" style="background: var(--color-card); border: 1px solid ${isVisited ? 'var(--color-success)' : 'var(--color-border)'}; border-radius: var(--radius-lg); padding: 1.25rem; display: flex; align-items: center; gap: 1.25rem; transition: all 0.2s ease; margin-bottom: 1rem; box-shadow: var(--shadow-sm);">
          <label style="cursor: pointer; display: flex; align-items: center;" title="Mark as Visited">
            <input type="checkbox" ${isVisited ? 'checked' : ''} class="visited-checkbox" data-id="${item.id}" style="width: 22px; height: 22px; accent-color: var(--color-success); cursor: pointer;" />
          </label>

          <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; border-radius: var(--radius-md); object-fit: cover;" />

          <div style="flex: 1;">
            <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.25rem;">
              <span class="badge ${isVisited ? 'badge-sky' : 'badge-navy'}" style="font-size: 0.72rem;">${item.category}</span>
              ${isVisited ? '<span class="badge badge-sky" style="background: #dcfce7; color: #15803d; font-size: 0.72rem;"><i class="fas fa-check"></i> Visited</span>' : ''}
            </div>
            <h4 style="font-size: 1.1rem; color: var(--color-navy); margin-bottom: 0.2rem; ${isVisited ? 'text-decoration: line-through; opacity: 0.75;' : ''}">${item.name}</h4>
            <div style="font-size: 0.85rem; color: var(--color-text-muted);">
              ⏱ ${item.duration || '1.5 hrs'} • 💵 ${item.priceRange || 'Free'} • ⭐ ${item.rating}
            </div>
          </div>

          <div style="display: flex; gap: 0.75rem; align-items: center;">
            <a href="details.html?spot=${encodeURIComponent(item.id)}" class="btn btn-secondary btn-sm" title="View details">
              <i class="fas fa-external-link-alt"></i> Details
            </a>
            <button class="remove-fav-btn" data-id="${item.id}" title="Remove from list" style="color: var(--color-danger); padding: 0.5rem; font-size: 1.1rem;">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Bind Checkboxes
    bucketListContainer.querySelectorAll('.visited-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        app.toggleVisited(cb.dataset.id);
        renderBucketList();
      });
    });

    // Bind Remove Buttons
    bucketListContainer.querySelectorAll('.remove-fav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const itm = allItems.find(i => i.id === id);
        app.toggleFavorite(id, itm ? itm.name : '');
        renderBucketList();
      });
    });
  }

  // Clear All Favorites Button
  if (clearAllFavsBtn) {
    clearAllFavsBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear your saved Bathinda Bucket List?')) {
        localStorage.removeItem('aurevia_bathinda_favorites');
        localStorage.removeItem('yatra_bathinda_favorites');
        app.showToast('Bucket List cleared', 'info');
        window.dispatchEvent(new CustomEvent('favoritesUpdated'));
        renderBucketList();
      }
    });
  }

  // --- Render Saved Custom Plans ---
  function renderSavedTrips() {
    if (!savedTripsContainer) return;
    const trips = app.getSavedTrips();

    if (trips.length === 0) {
      savedTripsContainer.innerHTML = `
        <div style="padding: 2rem; text-align: center; color: var(--color-text-muted); background: var(--color-card); border-radius: var(--radius-lg); border: 1px solid var(--color-border);">
          <i class="fas fa-calendar-alt" style="font-size: 2rem; color: #cbd5e1; margin-bottom: 0.5rem;"></i>
          <p>No custom itineraries saved yet.</p>
          <a href="planner.html" class="btn btn-secondary btn-sm" style="margin-top: 0.75rem;">Build Trip in Planner</a>
        </div>
      `;
      return;
    }

    savedTripsContainer.innerHTML = trips.map(trip => `
      <div style="background: var(--color-card); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 1.5rem; margin-bottom: 1rem; box-shadow: var(--shadow-sm);">
        <div class="flex-between" style="margin-bottom: 0.5rem;">
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <span class="badge badge-amber">${trip.duration ? trip.duration.replace('-', ' ').toUpperCase() : '1 DAY'}</span>
            <span class="badge badge-sky">${trip.travelers || 2} TRAVELERS</span>
          </div>
          <button class="delete-trip-btn" data-trip-id="${trip.id}" style="color: var(--color-danger); font-size: 0.9rem;" title="Delete this plan">
            <i class="fas fa-trash"></i>
          </button>
        </div>
        <h4 style="font-size: 1.15rem; color: var(--color-navy); margin-bottom: 0.25rem;">Custom Bathinda Itinerary</h4>
        <div style="font-size: 0.85rem; color: var(--color-text-light); margin-bottom: 0.75rem;">Created on ${trip.date} • Est. Budget: <strong>${trip.estBudget || '₹1,500'}</strong></div>
        <div style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1rem;">
          <strong>Included Spots (${(trip.spots || []).length}):</strong> ${(trip.spots || []).map(id => {
            const itm = allItems.find(i => i.id === id);
            return itm ? itm.name : id;
          }).join(', ')}
        </div>
        <a href="planner.html" class="btn btn-secondary btn-sm">
          <i class="fas fa-edit"></i> Edit in Planner
        </a>
      </div>
    `).join('');

    savedTripsContainer.querySelectorAll('.delete-trip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        app.deleteTrip(btn.dataset.tripId);
        renderSavedTrips();
      });
    });
  }

  // --- Render Inspiration Photo Gallery ---
  function renderGallery() {
    if (!galleryContainer) return;

    currentFilteredGallery = galleryItems.filter(item => {
      if (activeGalleryCategory === 'all') return true;
      return item.category && item.category.toLowerCase().includes(activeGalleryCategory.toLowerCase());
    });

    galleryContainer.innerHTML = currentFilteredGallery.map((item, idx) => `
      <div class="masonry-item" data-index="${idx}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="masonry-overlay">
          <div>
            <span class="badge badge-amber" style="font-size: 0.7rem; margin-bottom: 0.4rem;">${item.category}</span>
            <h4 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.25rem;">${item.title}</h4>
            <p style="font-size: 0.82rem; color: #cbd5e1; margin: 0;">${item.caption}</p>
          </div>
        </div>
      </div>
    `).join('');

    galleryContainer.querySelectorAll('.masonry-item').forEach(card => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.dataset.index, 10);
        openLightbox(idx);
      });
    });
  }

  // Gallery Filter Buttons
  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGalleryCategory = btn.dataset.category;
      renderGallery();
    });
  });

  // --- Lightbox Modal ---
  function openLightbox(index) {
    if (!lightboxModal) return;
    activeLightboxIndex = index;
    const item = currentFilteredGallery[index];
    if (!item) return;

    lightboxImg.src = item.image;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    if (lightboxLink && item.spotId) {
      lightboxLink.href = `details.html?spot=${encodeURIComponent(item.spotId)}`;
      lightboxLink.style.display = 'inline-flex';
    } else if (lightboxLink) {
      lightboxLink.style.display = 'none';
    }

    lightboxModal.classList.add('open');
  }

  function closeLightbox() {
    if (lightboxModal) lightboxModal.classList.remove('open');
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') {
      activeLightboxIndex = (activeLightboxIndex + 1) % currentFilteredGallery.length;
      openLightbox(activeLightboxIndex);
    } else if (e.key === 'ArrowLeft') {
      activeLightboxIndex = (activeLightboxIndex - 1 + currentFilteredGallery.length) % currentFilteredGallery.length;
      openLightbox(activeLightboxIndex);
    }
  });

  // Listen for updates
  window.addEventListener('favoritesUpdated', renderBucketList);
  window.addEventListener('tripsUpdated', renderSavedTrips);

  // Initial calls
  renderBucketList();
  renderSavedTrips();
  renderGallery();
});

