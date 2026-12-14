// Aurevia Bathinda — Dynamic Spot Details Master Template Controller
document.addEventListener('DOMContentLoaded', async () => {
  const app = window.AureviaApp || window.YatraApp;
  const urlParams = new URLSearchParams(window.location.search);
  const spotId = urlParams.get('spot') || urlParams.get('id') || 'qila-mubarak';

  const item = await app.getItemById(spotId);
  const container = document.getElementById('details-content');

  if (!item) {
    if (container) {
      container.innerHTML = `
        <div class="container section-padding" style="text-align: center;">
          <div style="background: var(--color-card); padding: 4rem 2rem; border-radius: var(--radius-xl); border: 1px solid var(--color-border); max-width: 600px; margin: 0 auto;">
            <i class="fas fa-exclamation-circle" style="font-size: 3.5rem; color: var(--color-danger); margin-bottom: 1rem;"></i>
            <h2 style="font-size: 1.8rem; margin-bottom: 0.75rem;">Spot Not Found</h2>
            <p style="margin-bottom: 2rem;">The Bathinda destination or experience you requested does not exist or has moved.</p>
            <a href="explore.html" class="btn btn-primary">Browse All Bathinda Spots</a>
          </div>
        </div>
      `;
    }
    return;
  }

  // Update Page Title
  document.title = `${item.name} — Aurevia Bathinda`;

  // Render Complete Dynamic Template
  const isFav = app.isFavorite(item.id);
  const audioText = item.audioNarration || `${item.name}. ${item.description}`;

  container.innerHTML = `
    <!-- Spot Hero Banner -->
    <section class="spot-detail-hero" style="background-image: url('${item.image}');">
      <div class="overlay"></div>
      <div class="container detail-header-content">
        <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 1rem; flex-wrap: wrap;">
          <span class="badge badge-amber">${item.category}</span>
          <span class="badge badge-sky">${(item.type || 'destination').toUpperCase()}</span>
          ${item.popular ? '<span class="badge badge-navy"><i class="fas fa-fire"></i> Popular Highlight</span>' : ''}
        </div>

        <h1 style="font-size: 3rem; color: white; margin-bottom: 0.25rem;">${item.name}</h1>
        <div style="font-size: 1.5rem; color: var(--color-amber); font-weight: 700; margin-bottom: 1rem;">${item.punjabiName || ''}</div>
        
        <p style="font-size: 1.15rem; max-width: 800px; color: #e2e8f0; margin-bottom: 1.75rem;">
          ${item.tagline || item.description}
        </p>

        <!-- Action Bar -->
        <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;">
          <button id="save-spot-btn" class="btn ${isFav ? 'btn-accent' : 'btn-primary'}" data-fav-id="${item.id}">
            <i class="${isFav ? 'fas fa-heart' : 'far fa-heart'}"></i>
            <span>${isFav ? 'Saved in Bucket List' : 'Save to Bucket List'}</span>
          </button>

          <button id="audio-guide-btn" class="btn btn-dark" style="border: 1px solid rgba(255,255,255,0.2);">
            <i class="fas fa-volume-up" id="audio-icon"></i>
            <span id="audio-btn-text">Listen Audio Guide</span>
          </button>

          <button id="share-spot-btn" class="btn btn-secondary btn-sm" style="background: rgba(255,255,255,0.15); color: white; border: 1px solid rgba(255,255,255,0.2);">
            <i class="fas fa-share-alt"></i> Share
          </button>

          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name + ' Bathinda Punjab')}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="background: rgba(255,255,255,0.15); color: white; border: 1px solid rgba(255,255,255,0.2);">
            <i class="fas fa-directions"></i> Get Directions
          </a>
        </div>
      </div>
    </section>

    <!-- Main Content Area -->
    <div class="container section-padding">
      <!-- Quick Info Grid -->
      <div class="quick-info-grid">
        <div class="info-card">
          <div class="info-card-icon"><i class="fas fa-clock"></i></div>
          <div>
            <div style="font-size: 0.78rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 700;">Opening Timings</div>
            <div style="font-weight: 700; color: var(--color-navy);">${item.timings || '9:00 AM – 6:00 PM'}</div>
          </div>
        </div>

        <div class="info-card">
          <div class="info-card-icon" style="background: var(--color-amber-light); color: var(--color-amber-hover);"><i class="fas fa-ticket-alt"></i></div>
          <div>
            <div style="font-size: 0.78rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 700;">Entry Ticket</div>
            <div style="font-weight: 700; color: var(--color-navy);">${item.entryFee || item.priceRange || 'Free'}</div>
          </div>
        </div>

        <div class="info-card">
          <div class="info-card-icon"><i class="fas fa-hourglass-half"></i></div>
          <div>
            <div style="font-size: 0.78rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 700;">Suggested Duration</div>
            <div style="font-weight: 700; color: var(--color-navy);">${item.duration || '1.5 - 2 Hours'}</div>
          </div>
        </div>

        <div class="info-card">
          <div class="info-card-icon" style="background: #dcfce7; color: #15803d;"><i class="fas fa-calendar-check"></i></div>
          <div>
            <div style="font-size: 0.78rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 700;">Best Visiting Time</div>
            <div style="font-weight: 700; color: var(--color-navy);">${item.bestTime || 'October to March'}</div>
          </div>
        </div>
      </div>

      <!-- Two-Column Layout -->
      <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 3rem; margin-top: 2rem;">
        <!-- Left: Deep Story, Highlights, Map -->
        <div>
          <!-- Detailed Description -->
          <div style="background: var(--color-card); padding: 2.25rem; border-radius: var(--radius-xl); border: 1px solid var(--color-border); margin-bottom: 2.5rem; box-shadow: var(--shadow-sm);">
            <h2 style="font-size: 1.6rem; margin-bottom: 1rem; color: var(--color-navy);">About ${item.name}</h2>
            <p style="font-size: 1.05rem; line-height: 1.8; color: var(--color-text-muted); margin-bottom: 1.75rem;">
              ${item.description}
            </p>

            ${item.highlights && item.highlights.length ? `
              <h3 style="font-size: 1.2rem; margin-bottom: 1rem; color: var(--color-navy);">Key Highlights & Experiences</h3>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem;">
                ${item.highlights.map(h => `
                  <li style="display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.98rem; color: var(--color-text-main);">
                    <i class="fas fa-check-circle" style="color: var(--color-sky); margin-top: 4px;"></i>
                    <span>${h}</span>
                  </li>
                `).join('')}
              </ul>
            ` : ''}

            ${item.howToReach ? `
              <div style="margin-top: 1.75rem; padding: 1.25rem; background: var(--color-sky-light); border-radius: var(--radius-lg); border-left: 4px solid var(--color-sky);">
                <div style="font-weight: 700; color: var(--color-sky-hover); margin-bottom: 0.25rem;"><i class="fas fa-route"></i> How to Reach</div>
                <p style="font-size: 0.95rem; color: var(--color-navy); margin: 0;">${item.howToReach}</p>
              </div>
            ` : ''}
          </div>

          <!-- Interactive Location Map -->
          <div style="background: var(--color-card); padding: 2rem; border-radius: var(--radius-xl); border: 1px solid var(--color-border); margin-bottom: 2.5rem;">
            <div class="flex-between" style="margin-bottom: 1.25rem;">
              <h2 style="font-size: 1.4rem; color: var(--color-navy);"><i class="fas fa-map-marked-alt" style="color: var(--color-sky);"></i> Exact Location</h2>
              <span style="font-size: 0.9rem; color: var(--color-text-muted);">${item.location || 'Bathinda, Punjab'}</span>
            </div>
            <div id="spot-detail-map" style="height: 320px; border-radius: var(--radius-lg); border: 1px solid var(--color-border);"></div>
          </div>

          <!-- Customer Reviews & Feedback Section -->
          <div style="background: var(--color-card); padding: 2.25rem; border-radius: var(--radius-xl); border: 1px solid var(--color-border);">
            <div class="flex-between" style="margin-bottom: 1.5rem;">
              <div>
                <h2 style="font-size: 1.4rem; color: var(--color-navy);">Traveler Reviews</h2>
                <div style="color: var(--color-amber); font-weight: 700; font-size: 1.1rem; display: flex; align-items: center; gap: 0.4rem; margin-top: 0.25rem;">
                  <i class="fas fa-star"></i>
                  <span>${item.rating}</span>
                  <span style="color: var(--color-text-light); font-weight: 400; font-size: 0.9rem;">based on community ratings</span>
                </div>
              </div>
            </div>

            <!-- Existing & Custom Reviews List -->
            <div id="reviews-list-container" style="display: flex; flex-direction: column; gap: 1.25rem; margin-bottom: 2.5rem;">
              <!-- Populated dynamically -->
            </div>

            <!-- Interactive Add Review Form -->
            <div style="background: #f8fafc; padding: 1.5rem; border-radius: var(--radius-lg); border: 1px solid var(--color-border);">
              <h3 style="font-size: 1.15rem; margin-bottom: 1rem; color: var(--color-navy);">Share Your Experience</h3>
              <form id="add-review-form">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                  <div>
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.35rem;">Your Name</label>
                    <input type="text" id="review-author" class="newsletter-input" style="width: 100%; background: white; color: var(--color-text-main);" placeholder="e.g. Jasleen Kaur" required />
                  </div>
                  <div>
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.35rem;">Your Rating</label>
                    <select id="review-rating" class="newsletter-input" style="width: 100%; background: white; color: var(--color-text-main);" required>
                      <option value="5">⭐⭐⭐⭐⭐ (5 - Exceptional)</option>
                      <option value="4">⭐⭐⭐⭐ (4 - Very Good)</option>
                      <option value="3">⭐⭐⭐ (3 - Average)</option>
                      <option value="2">⭐⭐ (2 - Below Average)</option>
                      <option value="1">⭐ (1 - Disappointing)</option>
                    </select>
                  </div>
                </div>
                <div style="margin-bottom: 1rem;">
                  <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.35rem;">Your Review / Local Tips</label>
                  <textarea id="review-text" rows="3" class="newsletter-input" style="width: 100%; background: white; color: var(--color-text-main);" placeholder="Tell travelers what you enjoyed, best time to visit, or photo tips..." required></textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-sm">
                  <i class="fas fa-paper-plane"></i> Post Review
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- Right Sidebar: Nearby Food & Delicacies + Fast Planner Hook -->
        <div>
          <!-- Nearby Delicacies Box -->
          <div style="background: var(--color-card); padding: 1.75rem; border-radius: var(--radius-xl); border: 1px solid var(--color-border); margin-bottom: 2rem; box-shadow: var(--shadow-sm);">
            <h3 style="font-size: 1.25rem; color: var(--color-navy); margin-bottom: 1.25rem; display: flex; align-items: center; gap: 0.5rem;">
              <i class="fas fa-utensils" style="color: var(--color-amber);"></i>
              <span>Nearby Malwa Delicacies</span>
            </h3>
            <div id="nearby-food-list" style="display: flex; flex-direction: column; gap: 1rem;">
              <!-- Populated dynamically -->
            </div>
          </div>

          <!-- Trip Planner Hook Box -->
          <div style="background: linear-gradient(135deg, var(--color-navy), var(--color-navy-light)); color: white; padding: 2rem; border-radius: var(--radius-xl); box-shadow: var(--shadow-lg);">
            <div class="badge badge-amber" style="margin-bottom: 0.75rem;">Interactive Wizard</div>
            <h3 style="font-size: 1.4rem; color: white; margin-bottom: 0.75rem;">Build a Custom Bathinda Itinerary</h3>
            <p style="font-size: 0.92rem; color: #cbd5e1; margin-bottom: 1.5rem;">
              Combine <strong>${item.name}</strong> with top historical forts, boating lakes, and authentic Malwa dhabas.
            </p>
            <a href="planner.html" class="btn btn-primary" style="width: 100%;">
              <span>Launch 4-Step Planner</span>
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind Save / Favorite button
  const saveBtn = document.getElementById('save-spot-btn');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const added = app.toggleFavorite(item.id, item.name);
      saveBtn.className = `btn ${added ? 'btn-accent' : 'btn-primary'}`;
      saveBtn.innerHTML = `
        <i class="${added ? 'fas fa-heart' : 'far fa-heart'}"></i>
        <span>${added ? 'Saved in Bucket List' : 'Save to Bucket List'}</span>
      `;
    });
  }

  // Bind Audio Guide Button
  const audioBtn = document.getElementById('audio-guide-btn');
  const audioIcon = document.getElementById('audio-icon');
  const audioTextEl = document.getElementById('audio-btn-text');
  let isPlayingAudio = false;

  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      if (isPlayingAudio) {
        app.stopSpeaking();
        isPlayingAudio = false;
        if (audioIcon) audioIcon.className = 'fas fa-volume-up';
        if (audioTextEl) audioTextEl.textContent = 'Listen Audio Guide';
        app.showToast('Audio narration paused', 'info');
      } else {
        const started = app.speakText(
          audioText,
          () => {
            isPlayingAudio = true;
            if (audioIcon) audioIcon.className = 'fas fa-stop-circle';
            if (audioTextEl) audioTextEl.textContent = 'Stop Narration';
            app.showToast('Playing audio guide...', 'info');
          },
          () => {
            isPlayingAudio = false;
            if (audioIcon) audioIcon.className = 'fas fa-volume-up';
            if (audioTextEl) audioTextEl.textContent = 'Listen Audio Guide';
          }
        );
      }
    });
  }

  // Bind Share Button
  const shareBtn = document.getElementById('share-spot-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href);
        app.showToast('Spot link copied to clipboard! 📋', 'success');
      } else {
        app.showToast(window.location.href, 'info');
      }
    });
  }

  // Render Leaflet Spot Map
  if (typeof L !== 'undefined' && item.coordinates && document.getElementById('spot-detail-map')) {
    try {
      const map = L.map('spot-detail-map').setView(item.coordinates, 14);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      const marker = L.marker(item.coordinates).addTo(map);
      marker.bindPopup(`<strong>${item.name}</strong><br>${item.location || 'Bathinda'}`).openPopup();
    } catch (e) {
      console.warn('Map initialization note:', e);
    }
  }

  // Render Reviews
  function renderReviews() {
    const listContainer = document.getElementById('reviews-list-container');
    if (!listContainer) return;

    const curated = item.userReviews || [];
    const custom = app.getCustomReviews(item.id);
    const combined = [...custom, ...curated];

    if (combined.length === 0) {
      listContainer.innerHTML = `<p style="color: var(--color-text-muted); font-style: italic;">No reviews yet. Be the first to share your experience!</p>`;
      return;
    }

    listContainer.innerHTML = combined.map(r => `
      <div style="border-bottom: 1px solid var(--color-border); padding-bottom: 1rem;">
        <div class="flex-between" style="margin-bottom: 0.35rem;">
          <div style="font-weight: 700; color: var(--color-navy); font-size: 0.98rem;">${r.author}</div>
          <div style="font-size: 0.8rem; color: var(--color-text-light);">${r.date || 'Recently'}</div>
        </div>
        <div style="color: var(--color-amber); font-size: 0.85rem; margin-bottom: 0.4rem;">
          ${'⭐'.repeat(r.rating || 5)}
        </div>
        <p style="font-size: 0.92rem; color: var(--color-text-muted); margin: 0; line-height: 1.5;">${r.comment}</p>
      </div>
    `).join('');
  }

  renderReviews();

  // Add Review Form Submit
  const reviewForm = document.getElementById('add-review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('review-author').value.trim();
      const rating = parseInt(document.getElementById('review-rating').value, 10);
      const comment = document.getElementById('review-text').value.trim();

      if (!author || !comment) return;

      app.addReview(item.id, {
        author,
        rating,
        comment,
        date: 'Just now'
      });

      reviewForm.reset();
      renderReviews();
    });
  }

  // Render Nearby Food Recommendations
  async function renderNearbyFood() {
    const foodContainer = document.getElementById('nearby-food-list');
    if (!foodContainer) return;

    const all = await app.getAllItems();
    const eateries = all.filter(i => i.type === 'eatery');
    
    let matchedEateries = [];
    if (item.nearbyFoodIds && item.nearbyFoodIds.length) {
      matchedEateries = eateries.filter(e => item.nearbyFoodIds.includes(e.id));
    }
    if (matchedEateries.length === 0) {
      matchedEateries = eateries.slice(0, 3);
    }

    foodContainer.innerHTML = matchedEateries.map(food => `
      <a href="details.html?spot=${encodeURIComponent(food.id)}" style="display: flex; gap: 1rem; text-decoration: none; padding: 0.6rem; border-radius: var(--radius-md); transition: background 0.15s; background: #f8fafc; border: 1px solid var(--color-border);" onmouseover="this.style.background='var(--color-sky-light)'" onmouseout="this.style.background='#f8fafc'">
        <img src="${food.image}" alt="${food.name}" style="width: 70px; height: 70px; border-radius: var(--radius-md); object-fit: cover;" />
        <div style="flex: 1;">
          <h4 style="font-size: 0.95rem; margin-bottom: 0.2rem; color: var(--color-navy);">${food.name}</h4>
          <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-bottom: 0.2rem;">${food.category} • ⭐ ${food.rating}</div>
          <div style="font-size: 0.82rem; font-weight: 700; color: var(--color-sky-hover);">${food.priceRange || '₹150-₹300'}</div>
        </div>
      </a>
    `).join('');
  }

  renderNearbyFood();
});

