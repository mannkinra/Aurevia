// Aurevia Bathinda — Dynamic Global Component Injector
(function() {
  function getCurrentPage() {
    const path = window.location.pathname.toLowerCase();
    if (path.endsWith('explore.html')) return 'explore';
    if (path.endsWith('details.html')) return 'details';
    if (path.endsWith('planner.html')) return 'planner';
    if (path.endsWith('favorites.html')) return 'favorites';
    if (path.endsWith('about.html')) return 'about';
    return 'home';
  }

  function getFavCount() {
    try {
      const favs = JSON.parse(localStorage.getItem('aurevia_bathinda_favorites') || localStorage.getItem('yatra_bathinda_favorites') || '[]');
      return favs.length;
    } catch (e) {
      return 0;
    }
  }

  function injectNavbar() {
    const page = getCurrentPage();
    const navPlaceholder = document.getElementById('navbar-placeholder') || document.body;

    const navbarHTML = `
      <header class="glass-nav" id="global-header">
        <div class="container nav-container">
          <a href="index.html" class="brand-logo" aria-label="Aurevia Bathinda Homepage">
            <div class="brand-icon"><i class="fas fa-compass"></i></div>
            <span>Aure<span class="accent">via</span></span>
          </a>

          <ul class="nav-links">
            <li><a href="index.html" class="nav-link ${page === 'home' ? 'active' : ''}">Home</a></li>
            <li><a href="explore.html" class="nav-link ${page === 'explore' ? 'active' : ''}">Explore</a></li>
            <li><a href="planner.html" class="nav-link ${page === 'planner' ? 'active' : ''}">Trip Planner</a></li>
            <li><a href="favorites.html" class="nav-link ${page === 'favorites' ? 'active' : ''}">Bucket List & Gallery</a></li>
            <li><a href="about.html" class="nav-link ${page === 'about' ? 'active' : ''}">About & Concierge</a></li>
          </ul>

          <div class="nav-actions">
            <button class="search-trigger-btn" id="open-search-btn" title="Search Bathinda (Ctrl+K)">
              <i class="fas fa-search"></i>
              <span>Search spots...</span>
              <kbd>Ctrl K</kbd>
            </button>

            <a href="favorites.html" class="nav-fav-badge" title="My Saved Bucket List">
              <i class="fas fa-heart"></i>
              <span class="badge-count" id="nav-fav-counter">${getFavCount()}</span>
            </a>

            <button class="mobile-toggle-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu">
              <i class="fas fa-bars"></i>
            </button>
          </div>
        </div>

        <div class="mobile-nav-drawer" id="mobile-nav-drawer">
          <a href="index.html" class="nav-link ${page === 'home' ? 'active' : ''}">Home</a>
          <a href="explore.html" class="nav-link ${page === 'explore' ? 'active' : ''}">Explore Directory</a>
          <a href="planner.html" class="nav-link ${page === 'planner' ? 'active' : ''}">Trip Planner & Budget</a>
          <a href="favorites.html" class="nav-link ${page === 'favorites' ? 'active' : ''}">Bucket List & Gallery</a>
          <a href="about.html" class="nav-link ${page === 'about' ? 'active' : ''}">About & Local Concierge</a>
        </div>
      </header>
    `;

    if (document.getElementById('navbar-placeholder')) {
      document.getElementById('navbar-placeholder').outerHTML = navbarHTML;
    } else {
      document.body.insertAdjacentHTML('afterbegin', navbarHTML);
    }

    // Bind Mobile Toggle
    const mobileBtn = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        mobileDrawer.classList.toggle('open');
        const icon = mobileBtn.querySelector('i');
        if (icon) {
          icon.className = mobileDrawer.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
        }
      });
    }
  }

  function injectFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    const footerHTML = `
      <footer class="site-footer" id="global-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="brand-logo" style="margin-bottom: 1rem;">
                <div class="brand-icon"><i class="fas fa-compass"></i></div>
                <span>Aure<span class="accent">via</span></span>
              </div>
              <p style="margin-bottom: 1.25rem; font-size: 0.92rem; color: #94a3b8;">
                Your smart, local guide to the historic Heart of Malwa. Curated for travelers, history buffs, and food lovers seeking authentic Bathinda experiences.
              </p>
              <div class="social-links" style="display: flex; gap: 0.75rem; font-size: 1.1rem;">
                <a href="#" class="nav-fav-badge" style="width: 36px; height: 36px;" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="#" class="nav-fav-badge" style="width: 36px; height: 36px;" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                <a href="#" class="nav-fav-badge" style="width: 36px; height: 36px;" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                <a href="#" class="nav-fav-badge" style="width: 36px; height: 36px;" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
              </div>
            </div>

            <div class="footer-col">
              <h4>Quick Navigation</h4>
              <ul>
                <li><a href="index.html">Home Overview</a></li>
                <li><a href="explore.html?tab=places">Historical Forts & Lakes</a></li>
                <li><a href="explore.html?tab=food">Malwa Dhabas & Sweets</a></li>
                <li><a href="planner.html">4-Step Trip Wizard</a></li>
                <li><a href="favorites.html">Bucket List & Gallery</a></li>
                <li><a href="about.html">Local Concierge</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Emergency Contacts</h4>
              <div class="emergency-pills">
                <div class="emergency-pill">
                  <i class="fas fa-shield-alt"></i>
                  <div>
                    <strong>Police Control:</strong> 112
                  </div>
                </div>
                <div class="emergency-pill">
                  <i class="fas fa-hospital"></i>
                  <div>
                    <strong>Civil Hospital:</strong> 0164-2212354
                  </div>
                </div>
                <div class="emergency-pill">
                  <i class="fas fa-train"></i>
                  <div>
                    <strong>Railway Enquiry:</strong> 139
                  </div>
                </div>
              </div>
            </div>

            <div class="footer-col">
              <h4>Malwa Travel Updates</h4>
              <p style="font-size: 0.88rem; margin-bottom: 0.75rem; color: #94a3b8;">
                Receive seasonal itinerary guides, festival alerts, and exclusive local culinary recommendations.
              </p>
              <form class="newsletter-form" id="global-newsletter-form" onsubmit="event.preventDefault(); (window.AureviaApp || window.YatraApp) && (window.AureviaApp || window.YatraApp).showToast('Thank you for subscribing to Aurevia Bathinda Travel updates!', 'success'); this.reset();">
                <input type="email" class="newsletter-input" placeholder="Enter your email" required />
                <button type="submit" class="btn btn-primary btn-sm">Join</button>
              </form>
            </div>
          </div>

          <div class="footer-bottom">
            <div>
              © ${new Date().getFullYear()} Aurevia. Built with local pride for Punjab Tourism.
            </div>
            <div style="display: flex; gap: 1.5rem;">
              <a href="about.html#faq">FAQs</a>
              <a href="about.html#concierge">Contact Concierge</a>
              <a href="planner.html">Trip Planner</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    if (footerPlaceholder) {
      footerPlaceholder.outerHTML = footerHTML;
    } else {
      document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
  }

  function injectSearchModal() {
    if (document.getElementById('global-search-modal')) return;

    const modalHTML = `
      <div class="search-modal-backdrop" id="global-search-modal">
        <div class="search-modal">
          <div class="search-input-header">
            <i class="fas fa-search"></i>
            <input type="text" class="global-search-input" id="search-modal-input" placeholder="Search places, dhabas, activities, or food (e.g. Qila, Dhodha, Boating)..." autocomplete="off" />
            <button class="search-close-btn" id="close-search-btn" aria-label="Close search"><i class="fas fa-times"></i></button>
          </div>

          <div class="search-results-list" id="search-modal-results">
            <div style="padding: 2rem; text-align: center; color: var(--color-text-light);">
              <i class="fas fa-compass" style="font-size: 2rem; margin-bottom: 0.5rem; color: var(--color-sky);"></i>
              <p>Type to search all Bathinda attractions, eateries, and activities on Aurevia...</p>
            </div>
          </div>

          <div class="search-modal-footer">
            <span><kbd>↑</kbd> <kbd>↓</kbd> to navigate &nbsp; <kbd>Enter</kbd> to select &nbsp; <kbd>ESC</kbd> to close</span>
            <span id="search-match-count">0 matches</span>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  function injectToastContainer() {
    if (document.getElementById('toast-container')) return;
    const toastHTML = `<div class="toast-container" id="toast-container"></div>`;
    document.body.insertAdjacentHTML('beforeend', toastHTML);
  }

  // Initialize injected elements when DOM is ready
  function init() {
    injectNavbar();
    injectFooter();
    injectSearchModal();
    injectToastContainer();

    // Listen for custom favorite updates to update badge count
    window.addEventListener('favoritesUpdated', () => {
      const badge = document.getElementById('nav-fav-counter');
      if (badge) badge.textContent = getFavCount();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

