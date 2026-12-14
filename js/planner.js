// Aurevia Bathinda — 4-Step Trip Planner & Interactive Budget Wizard
document.addEventListener('DOMContentLoaded', async () => {
  const app = window.AureviaApp || window.YatraApp;
  const allItems = await app.getAllItems();
  const destinations = allItems.filter(i => i.type === 'destination');
  const eateries = allItems.filter(i => i.type === 'eatery');
  const activities = allItems.filter(i => i.type === 'activity');

  // State
  let currentStep = 1;
  let selectedSpotIds = new Set(['qila-mubarak', 'bathinda-lake', 'rose-garden', 'amrik-dhaba']);
  let tripDuration = '1-day'; // 'half-day', '1-day', '2-days', '3-days'
  let travelStyle = 'heritage';
  let travelersCount = 2;

  // Budget Rates
  let transportRate = 200; // Auto Rickshaw
  let foodRate = 400; // Punjabi Dhaba Feast
  let hotelRate = 1800; // Standard Hotel (if >1 day)

  // DOM Containers
  const stepIndicators = document.querySelectorAll('.wizard-step-indicator');
  const stepContents = document.querySelectorAll('.wizard-step-content');
  const progressBar = document.getElementById('wizard-progress-fill');
  const spotsSelectionGrid = document.getElementById('spots-selection-grid');
  const selectedCountEl = document.getElementById('selected-spots-count');

  // Navigation Buttons
  const nextBtn = document.getElementById('wizard-next-btn');
  const prevBtn = document.getElementById('wizard-prev-btn');

  // Render Step 1 Spots Grid
  function renderSpotsGrid() {
    if (!spotsSelectionGrid) return;
    spotsSelectionGrid.innerHTML = allItems.map(item => {
      const isSelected = selectedSpotIds.has(item.id);
      return `
        <div class="select-spot-card ${isSelected ? 'selected' : ''}" data-spot-id="${item.id}">
          <input type="checkbox" ${isSelected ? 'checked' : ''} style="accent-color: var(--color-sky); width: 20px; height: 20px; pointer-events: none;" />
          <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; border-radius: var(--radius-md); object-fit: cover;" />
          <div style="flex: 1;">
            <h4 style="font-size: 0.95rem; margin-bottom: 0.2rem; color: var(--color-navy);">${item.name}</h4>
            <div style="font-size: 0.8rem; color: var(--color-text-muted);">${item.category} • ${item.duration || '1.5 hrs'}</div>
          </div>
          <span class="badge ${isSelected ? 'badge-sky' : 'badge-navy'}" style="font-size: 0.72rem;">${item.priceRange || 'Free'}</span>
        </div>
      `;
    }).join('');

    spotsSelectionGrid.querySelectorAll('.select-spot-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.spotId;
        if (selectedSpotIds.has(id)) {
          selectedSpotIds.delete(id);
        } else {
          selectedSpotIds.add(id);
        }
        renderSpotsGrid();
        updateSelectedCount();
      });
    });
  }

  function updateSelectedCount() {
    if (selectedCountEl) {
      selectedCountEl.textContent = `${selectedSpotIds.size} experiences selected`;
    }
  }

  // Quick Preset Spot Selectors
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      selectedSpotIds.clear();
      if (preset === 'heritage') {
        selectedSpotIds.add('qila-mubarak');
        selectedSpotIds.add('damdama-sahib');
        selectedSpotIds.add('amrik-dhaba');
        selectedSpotIds.add('bansal-sweets');
      } else if (preset === 'nature') {
        selectedSpotIds.add('bathinda-lake');
        selectedSpotIds.add('rose-garden');
        selectedSpotIds.add('chetak-park');
        selectedSpotIds.add('bir-talab-zoo');
      } else if (preset === 'food') {
        selectedSpotIds.add('amrik-dhaba');
        selectedSpotIds.add('bansal-sweets');
        selectedSpotIds.add('dhobi-bazaar-street-food');
        selectedSpotIds.add('lake-view-cafe');
      } else if (preset === 'all') {
        allItems.forEach(i => selectedSpotIds.add(i.id));
      }
      renderSpotsGrid();
      updateSelectedCount();
    });
  });

  // Step 2 Listeners: Fix duration selection toggle bug
  document.querySelectorAll('.duration-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.duration-pill').forEach(p => {
        p.classList.remove('selected');
        p.classList.remove('active');
      });
      pill.classList.add('selected');
      pill.classList.add('active');
      tripDuration = pill.dataset.duration;
      updateBudgetMath();
    });
  });

  document.querySelectorAll('.style-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.style-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      travelStyle = pill.dataset.style;
    });
  });

  const travelersInput = document.getElementById('travelers-slider');
  const travelersDisplay = document.getElementById('travelers-display');
  if (travelersInput && travelersDisplay) {
    travelersInput.addEventListener('input', (e) => {
      travelersCount = parseInt(e.target.value, 10);
      travelersDisplay.textContent = `${travelersCount} ${travelersCount === 1 ? 'Person' : 'People'}`;
      updateBudgetMath();
    });
  }

  // Step 3: Budget Sliders & Toggles
  const transportRadios = document.querySelectorAll('input[name="transport-option"]');
  transportRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      transportRate = parseInt(e.target.value, 10);
      updateBudgetMath();
    });
  });

  const foodRadios = document.querySelectorAll('input[name="food-option"]');
  foodRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      foodRate = parseInt(e.target.value, 10);
      updateBudgetMath();
    });
  });

  const hotelRadios = document.querySelectorAll('input[name="hotel-option"]');
  hotelRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      hotelRate = parseInt(e.target.value, 10);
      updateBudgetMath();
    });
  });

  function getDaysMultiplier() {
    if (tripDuration === 'half-day') return 0.5;
    if (tripDuration === '1-day') return 1;
    if (tripDuration === '2-days') return 2;
    if (tripDuration === '3-days') return 3;
    return 1;
  }

  function updateBudgetMath() {
    const days = getDaysMultiplier();
    const isMultiDay = days >= 2;

    // Show/hide accommodation box if multi-day
    const hotelWrapper = document.getElementById('hotel-calc-group');
    if (hotelWrapper) {
      hotelWrapper.style.display = isMultiDay ? 'block' : 'none';
    }

    // Calculate Activities Cost from selected items
    let activityCostPerPerson = 0;
    selectedSpotIds.forEach(id => {
      const itm = allItems.find(i => i.id === id);
      if (itm && typeof itm.budget === 'number') {
        activityCostPerPerson += itm.budget;
      }
    });

    const transportTotalPerPerson = transportRate * days;
    const foodTotalPerPerson = foodRate * days;
    const hotelTotalPerPerson = isMultiDay ? (hotelRate * (days - 1)) / (travelersCount > 1 ? 2 : 1) : 0;

    const perPersonTotal = Math.round(transportTotalPerPerson + foodTotalPerPerson + activityCostPerPerson + hotelTotalPerPerson);
    const grandTotal = perPersonTotal * travelersCount;

    // Update DOM Displays
    const perPersonEl = document.getElementById('budget-per-person-val');
    const grandTotalEl = document.getElementById('budget-grand-total-val');
    const transportBreakdownEl = document.getElementById('breakdown-transport');
    const foodBreakdownEl = document.getElementById('breakdown-food');
    const activityBreakdownEl = document.getElementById('breakdown-activity');
    const hotelBreakdownEl = document.getElementById('breakdown-hotel');

    if (perPersonEl) perPersonEl.textContent = `₹${perPersonTotal.toLocaleString('en-IN')}`;
    if (grandTotalEl) grandTotalEl.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
    if (transportBreakdownEl) transportBreakdownEl.textContent = `₹${Math.round(transportTotalPerPerson)}`;
    if (foodBreakdownEl) foodBreakdownEl.textContent = `₹${Math.round(foodTotalPerPerson)}`;
    if (activityBreakdownEl) activityBreakdownEl.textContent = `₹${Math.round(activityCostPerPerson)}`;
    if (hotelBreakdownEl) hotelBreakdownEl.textContent = `₹${Math.round(hotelTotalPerPerson)}`;
  }

  // Step 4: Generate Personalized Itinerary (1-day, 2-days, and 3-days support)
  function generateItinerary() {
    const timelineContainer = document.getElementById('generated-itinerary-timeline');
    if (!timelineContainer) return;

    const chosenItems = Array.from(selectedSpotIds).map(id => allItems.find(i => i.id === id)).filter(Boolean);
    const days = getDaysMultiplier();

    if (chosenItems.length === 0) {
      timelineContainer.innerHTML = `<p style="padding: 1.5rem; text-align: center; color: var(--color-text-muted);">Please select at least 1 Bathinda attraction in Step 1.</p>`;
      return;
    }

    let itineraryHTML = '';

    if (days <= 1) {
      itineraryHTML = `
        <div class="timeline-list">
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <span class="badge badge-sky" style="margin-bottom: 0.5rem;">08:30 AM — Breakfast</span>
              <h4 style="font-size: 1.1rem; margin-bottom: 0.3rem;">Morning Fuel & Punjabi Chai</h4>
              <p style="font-size: 0.9rem; color: var(--color-text-muted);">Start your morning with fresh Aloo Pyaz Parathas and sweet creamy curd near Bathinda Junction.</p>
            </div>
          </div>

          ${chosenItems.slice(0, 2).map((item, idx) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-card">
                <span class="badge badge-amber" style="margin-bottom: 0.5rem;">${idx === 0 ? '10:00 AM' : '11:45 AM'} — Exploration</span>
                <h4 style="font-size: 1.15rem; margin-bottom: 0.3rem;">${item.name} ${item.punjabiName ? `(${item.punjabiName})` : ''}</h4>
                <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 0.5rem;">${item.tagline || item.description}</p>
                <div style="font-size: 0.8rem; color: var(--color-sky-hover); font-weight: 600;">⏱ Estimated Time: ${item.duration || '1.5 Hours'} • ${item.priceRange || 'Free'}</div>
              </div>
            </div>
          `).join('')}

          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <span class="badge badge-sky" style="margin-bottom: 0.5rem;">01:30 PM — Malwa Lunch</span>
              <h4 style="font-size: 1.1rem; margin-bottom: 0.3rem;">Punjabi Dhaba Feast at Amrik Vaishno Dhaba</h4>
              <p style="font-size: 0.9rem; color: var(--color-text-muted);">Savor signature Dal Makhani, Paneer Bhurji, and steaming tandoori rotis with homemade white butter.</p>
            </div>
          </div>

          ${chosenItems.slice(2).map((item, idx) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-card">
                <span class="badge badge-amber" style="margin-bottom: 0.5rem;">${idx === 0 ? '03:30 PM' : '05:30 PM'} — Sightseeing</span>
                <h4 style="font-size: 1.15rem; margin-bottom: 0.3rem;">${item.name}</h4>
                <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 0.5rem;">${item.tagline || item.description}</p>
                <div style="font-size: 0.8rem; color: var(--color-sky-hover); font-weight: 600;">⏱ Estimated Time: ${item.duration || '1.5 Hours'} • ${item.priceRange || 'Free'}</div>
              </div>
            </div>
          `).join('')}

          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <span class="badge badge-sky" style="margin-bottom: 0.5rem;">07:30 PM — Evening Souvenirs</span>
              <h4 style="font-size: 1.1rem; margin-bottom: 0.3rem;">Dhobi Bazaar, Phulkari Shopping & Bansal Dhodha Sweet</h4>
              <p style="font-size: 0.9rem; color: var(--color-text-muted);">Pick up authentic embroidered Phulkari dupattas and pack fresh caramelized Dhodha boxes for home.</p>
            </div>
          </div>
        </div>
      `;
    } else if (days === 2) {
      const half = Math.ceil(chosenItems.length / 2);
      const day1Items = chosenItems.slice(0, half);
      const day2Items = chosenItems.slice(half);

      itineraryHTML = `
        <div style="display: flex; flex-direction: column; gap: 2.5rem;">
          <div>
            <h3 style="color: var(--color-sky-hover); font-size: 1.3rem; margin-bottom: 1rem;"><i class="fas fa-sun"></i> Day 1: Heritage Forts & Lakeside Sunset</h3>
            <div class="timeline-list">
              ${day1Items.map(item => `
                <div class="timeline-item">
                  <div class="timeline-dot"></div>
                  <div class="timeline-card">
                    <h4 style="font-size: 1.1rem; margin-bottom: 0.3rem;">${item.name}</h4>
                    <p style="font-size: 0.9rem; color: var(--color-text-muted);">${item.tagline || item.description}</p>
                    <div style="font-size: 0.8rem; color: var(--color-sky-hover); font-weight: 600; margin-top: 0.4rem;">⏱ Duration: ${item.duration || '1.5 Hours'} • ${item.priceRange || 'Free'}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div>
            <h3 style="color: var(--color-amber-hover); font-size: 1.3rem; margin-bottom: 1rem;"><i class="fas fa-compass"></i> Day 2: Nature, Shopping & Malwa Flavours</h3>
            <div class="timeline-list">
              ${day2Items.map(item => `
                <div class="timeline-item">
                  <div class="timeline-dot" style="border-color: var(--color-amber);"></div>
                  <div class="timeline-card">
                    <h4 style="font-size: 1.1rem; margin-bottom: 0.3rem;">${item.name}</h4>
                    <p style="font-size: 0.9rem; color: var(--color-text-muted);">${item.tagline || item.description}</p>
                    <div style="font-size: 0.8rem; color: var(--color-amber-hover); font-weight: 600; margin-top: 0.4rem;">⏱ Duration: ${item.duration || '1.5 Hours'} • ${item.priceRange || 'Free'}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      // 3 Days
      const chunkSize = Math.ceil(chosenItems.length / 3);
      const day1Items = chosenItems.slice(0, chunkSize);
      const day2Items = chosenItems.slice(chunkSize, chunkSize * 2);
      const day3Items = chosenItems.slice(chunkSize * 2);

      itineraryHTML = `
        <div style="display: flex; flex-direction: column; gap: 2.5rem;">
          <div>
            <h3 style="color: var(--color-sky-hover); font-size: 1.3rem; margin-bottom: 1rem;"><i class="fas fa-sun"></i> Day 1: Qila Mubarak & Ancient City Heritage</h3>
            <div class="timeline-list">
              ${day1Items.map(item => `
                <div class="timeline-item">
                  <div class="timeline-dot"></div>
                  <div class="timeline-card">
                    <h4 style="font-size: 1.1rem; margin-bottom: 0.3rem;">${item.name}</h4>
                    <p style="font-size: 0.9rem; color: var(--color-text-muted);">${item.tagline || item.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div>
            <h3 style="color: var(--color-amber-hover); font-size: 1.3rem; margin-bottom: 1rem;"><i class="fas fa-water"></i> Day 2: Thermal Lakes, Botanical Rose Garden & Waterfront</h3>
            <div class="timeline-list">
              ${(day2Items.length > 0 ? day2Items : day1Items).map(item => `
                <div class="timeline-item">
                  <div class="timeline-dot" style="border-color: var(--color-amber);"></div>
                  <div class="timeline-card">
                    <h4 style="font-size: 1.1rem; margin-bottom: 0.3rem;">${item.name}</h4>
                    <p style="font-size: 0.9rem; color: var(--color-text-muted);">${item.tagline || item.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div>
            <h3 style="color: #10b981; font-size: 1.3rem; margin-bottom: 1rem;"><i class="fas fa-heart"></i> Day 3: Takht Sri Damdama Sahib, Dhobi Bazaar & Confectioners</h3>
            <div class="timeline-list">
              ${(day3Items.length > 0 ? day3Items : chosenItems.slice(0, 2)).map(item => `
                <div class="timeline-item">
                  <div class="timeline-dot" style="border-color: #10b981;"></div>
                  <div class="timeline-card">
                    <h4 style="font-size: 1.1rem; margin-bottom: 0.3rem;">${item.name}</h4>
                    <p style="font-size: 0.9rem; color: var(--color-text-muted);">${item.tagline || item.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    timelineContainer.innerHTML = itineraryHTML;
  }

  // Step Navigation Logic
  function goToStep(step) {
    if (step < 1 || step > 4) return;

    if (step > 1 && selectedSpotIds.size === 0) {
      app.showToast('Please select at least 1 Bathinda spot to continue', 'warning');
      return;
    }

    currentStep = step;

    // Update Indicators
    stepIndicators.forEach((ind, idx) => {
      const stepNum = idx + 1;
      ind.classList.remove('active', 'completed');
      if (stepNum === currentStep) ind.classList.add('active');
      else if (stepNum < currentStep) ind.classList.add('completed');
    });

    // Update Progress Bar
    if (progressBar) {
      const pct = ((currentStep - 1) / 3) * 100;
      progressBar.style.width = `${pct}%`;
    }

    // Toggle Content Views
    stepContents.forEach((content, idx) => {
      content.classList.toggle('active', idx + 1 === currentStep);
    });

    // Button states
    if (prevBtn) {
      prevBtn.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    }
    if (nextBtn) {
      if (currentStep === 4) {
        nextBtn.style.display = 'none';
      } else {
        nextBtn.style.display = 'inline-flex';
        nextBtn.innerHTML = `<span>Continue</span> <i class="fas fa-arrow-right"></i>`;
      }
    }

    if (currentStep === 3) {
      updateBudgetMath();
    } else if (currentStep === 4) {
      generateItinerary();
    }

    window.scrollTo({ top: 120, behavior: 'smooth' });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => goToStep(currentStep + 1));
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToStep(currentStep - 1));
  }

  stepIndicators.forEach((ind, idx) => {
    ind.addEventListener('click', () => goToStep(idx + 1));
  });

  // Save Trip Button (Step 4)
  const saveTripBtn = document.getElementById('save-trip-btn');
  if (saveTripBtn) {
    saveTripBtn.addEventListener('click', () => {
      const tripData = {
        id: 'trip-' + Date.now(),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        duration: tripDuration,
        travelStyle,
        travelers: travelersCount,
        spots: Array.from(selectedSpotIds),
        estBudget: document.getElementById('budget-grand-total-val') ? document.getElementById('budget-grand-total-val').textContent : '₹1,500'
      };

      app.saveTrip(tripData);

      // Trigger Confetti Celebration 🎉
      triggerConfetti();
    });
  }

  // Print Itinerary Button
  const printTripBtn = document.getElementById('print-trip-btn');
  if (printTripBtn) {
    printTripBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Simple Confetti Animation
  function triggerConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.inset = '0';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '99999';
    document.body.appendChild(confettiContainer);

    const colors = ['#0ea5e9', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];
    for (let i = 0; i < 60; i++) {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.width = `${Math.random() * 10 + 6}px`;
      particle.style.height = `${Math.random() * 10 + 6}px`;
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.top = '-20px';
      particle.style.opacity = '1';
      particle.style.transform = `rotate(${Math.random() * 360}deg)`;
      particle.style.transition = `all ${Math.random() * 2 + 1.5}s ease-out`;

      confettiContainer.appendChild(particle);

      setTimeout(() => {
        particle.style.top = '100vh';
        particle.style.opacity = '0';
        particle.style.transform = `rotate(${Math.random() * 720}deg) translateX(${Math.random() * 100 - 50}px)`;
      }, 50);
    }

    setTimeout(() => confettiContainer.remove(), 3500);
  }

  // Initial load
  renderSpotsGrid();
  updateSelectedCount();
  updateBudgetMath();
});

