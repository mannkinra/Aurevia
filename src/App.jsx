import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Routes, Route, useNavigate, useLocation, useSearchParams, Link } from 'react-router-dom';
import { citiesData } from './cities';
import { allAttractions } from './data/cityDetails';
import { Navbar } from './components/Navbar';
import { CityCard } from './components/CityCard';
import CityFilters from './components/CityFilters';
import { CityDetails } from './components/CityDetails';
import { AttractionCard } from './components/AttractionCard';
import { SpotModal } from './components/SpotModal';
import { PunjabMap } from './components/PunjabMap';
import { TripPlanner } from './components/TripPlanner';
import { WeatherWidget } from './components/WeatherWidget';
import { TravelInfo } from './components/TravelInfo';
import { BookingForm } from './components/BookingForm';
import { LoginPage } from './components/LoginPage';
import { Footer } from './components/Footer';

const LEGACY_FAVORITE_ID_MAP = {
  1: 'bathinda-qila-mubarak',
  2: 'bathinda-damdama-sahib',
  3: 'bathinda-thermal-lakes',
  4: 'bathinda-rose-garden',
  5: 'bathinda-bir-talab-zoo',
  6: 'bathinda-chetak-park',
  7: 'bathinda-dhodha-house',
  8: 'bathinda-mittal-dhobi-bazar'
};

const VALID_ATTRACTION_IDS = new Set(allAttractions.map((a) => a.id));

const loadInitialFavorites = () => {
  try {
    const raw = localStorage.getItem('aurevia_favorites');
    if (!raw) {
      return ['amritsar-golden-temple', 'bathinda-qila-mubarak'];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const normalized = parsed
      .map((item) => (typeof item === 'number' ? LEGACY_FAVORITE_ID_MAP[item] : item))
      .filter((id) => typeof id === 'string' && VALID_ATTRACTION_IDS.has(id));
    return Array.from(new Set(normalized));
  } catch {
    return [];
  }
};

const FEATURED_HOME_SPOT_IDS = [
  'amritsar-golden-temple',
  'patiala-qila-mubarak',
  'anandpur-virasat-e-khalsa',
  'bathinda-qila-mubarak'
];

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const loadInitialUser = () => {
  try {
    const raw =
      sessionStorage.getItem('aurevia_user_session') ||
      localStorage.getItem('aurevia_user_session');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.email === 'string' && typeof parsed.fullName === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
};

const PlacesPage = ({ favorites, toggleFavorite, setSelectedSpot }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [filteredCities, setFilteredCities] = useState(citiesData);
  const [spotQuery, setSpotQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCityFilter, setSelectedCityFilter] = useState('All');

  useEffect(() => {
    setSpotQuery(initialQuery);
  }, [initialQuery]);

  const handleCityFilterChange = useCallback((nextCities) => {
    setFilteredCities(nextCities);
  }, []);

  const categories = [
    'All',
    'Historical',
    'Religious',
    'Nature & Lakes',
    'Parks & Gardens',
    'Culture & Museums',
    'Food & Markets'
  ];

  const filteredAttractions = useMemo(() => {
    const q = spotQuery.trim().toLowerCase();
    return allAttractions.filter((spot) => {
      const matchesCity = selectedCityFilter === 'All' || spot.citySlug === selectedCityFilter;
      const matchesCategory = selectedCategory === 'All' || spot.category === selectedCategory;
      if (!matchesCity || !matchesCategory) return false;
      if (!q) return true;
      return (
        spot.name.toLowerCase().includes(q) ||
        spot.cityName.toLowerCase().includes(q) ||
        spot.tagline.toLowerCase().includes(q) ||
        spot.category.toLowerCase().includes(q) ||
        spot.location.toLowerCase().includes(q)
      );
    });
  }, [spotQuery, selectedCategory, selectedCityFilter]);

  const clearSpotFilters = () => {
    setSpotQuery('');
    setSelectedCategory('All');
    setSelectedCityFilter('All');
    if (searchParams.has('q')) {
      setSearchParams({});
    }
  };

  return (
    <div className="places-view">
      <section className="places-section-block">
        <div className="section-heading">
          <span className="section-eyebrow">12 FEATURED DESTINATIONS</span>
          <h2><i className="fa-solid fa-compass"></i> Explore Punjab Destinations</h2>
          <p>Search by city, region, or highlight, or filter across Majha, Malwa, and Doaba.</p>
        </div>

        <CityFilters
          cities={citiesData}
          initialQuery={initialQuery}
          onFilterChange={handleCityFilterChange}
        />

        <div className="cities-grid">
          {filteredCities.length > 0 ? (
            filteredCities.map((city) => <CityCard key={city.id} city={city} />)
          ) : (
            <div className="cities-empty-state">
              <i className="fa-solid fa-magnifying-glass-location"></i>
              <p>No destinations matched your current search or region filter.</p>
            </div>
          )}
        </div>
      </section>

      <section className="places-section-block attractions-explorer-block">
        <div className="section-heading">
          <span className="section-eyebrow">STATEWIDE LANDMARKS</span>
          <h2><i className="fa-solid fa-location-dot"></i> Punjab Attractions Directory</h2>
          <p>Filter {allAttractions.length} curated forts, shrines, wetlands, museums, and food trails across Punjab.</p>
        </div>

        <div className="filters-bar">
          <div className="filters-top-controls">
            <div className="search-input-wrap">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                placeholder="Search attractions by name, city, or keyword..."
                value={spotQuery}
                onChange={(e) => setSpotQuery(e.target.value)}
              />
              {spotQuery && (
                <button
                  type="button"
                  className="clear-btn"
                  onClick={() => setSpotQuery('')}
                  aria-label="Clear search"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </div>

            <select
              className="city-select-filter"
              value={selectedCityFilter}
              onChange={(e) => setSelectedCityFilter(e.target.value)}
              aria-label="Filter attractions by city"
            >
              <option value="All">All 12 Cities</option>
              {citiesData.map((city) => (
                <option key={city.slug} value={city.slug}>
                  {city.name} ({city.region})
                </option>
              ))}
            </select>
          </div>

          <div className="category-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {(spotQuery || selectedCategory !== 'All' || selectedCityFilter !== 'All') && (
            <button type="button" className="clear-all-btn" onClick={clearSpotFilters}>
              <i className="fa-solid fa-filter-circle-xmark"></i> Clear Attraction Filters
            </button>
          )}
        </div>

        {filteredAttractions.length > 0 ? (
          <div className="spots-grid">
            {filteredAttractions.map((spot) => (
              <AttractionCard
                key={spot.id}
                spot={spot}
                isFavorite={favorites.includes(spot.id)}
                onToggleFavorite={toggleFavorite}
                onViewDetails={setSelectedSpot}
                showCityBadge={true}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <i className="fa-solid fa-magnifying-glass-location"></i>
            <h3>No matching attractions found</h3>
            <p>Try another keyword, city, or reset category filters.</p>
            <button type="button" className="btn-primary" onClick={clearSpotFilters}>
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export const App = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [heroSearchQuery, setHeroSearchQuery] = useState('');
  const [homeFilteredCities, setHomeFilteredCities] = useState(citiesData);
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [currentUser, setCurrentUser] = useState(loadInitialUser);


  useEffect(() => {
    if (!currentUser?.token) {
      setFavorites([]);
      return;
    }

    let cancelled = false;

    const loadFavorites = async () => {
      try {
        const response = await fetch(`${API_URL}/favorites`, {
          headers: {
            Authorization: `Bearer ${currentUser.token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Could not load saved locations.');
        }

        if (!cancelled) {
          setFavorites(
            Array.isArray(data.favorites)
              ? data.favorites.filter((id) => VALID_ATTRACTION_IDS.has(id))
              : []
          );
        }
      } catch (error) {
        console.error('Loading favorites failed:', error);
      }
    };

    loadFavorites();

    return () => {
      cancelled = true;
    };
  }, [currentUser?.token]);


  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  
  const toggleFavorite = useCallback(async (id) => {
    if (!currentUser?.token) {
      alert('Please sign in to save your favorite places.');
      navigate('/login');
      return;
    }

    const alreadySaved = favorites.includes(id);

    try {
      const response = await fetch(
        alreadySaved
          ? `${API_URL}/favorites/${encodeURIComponent(id)}`
          : `${API_URL}/favorites`,
        {
          method: alreadySaved ? 'DELETE' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${currentUser.token}`
          },
          ...(alreadySaved ? {} : {
            body: JSON.stringify({ attractionId: id })
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not update saved locations.');
      }

      setFavorites((prev) =>
        alreadySaved
          ? prev.filter((item) => item !== id)
          : prev.includes(id) ? prev : [...prev, id]
      );
    } catch (error) {
      console.error('Updating favorites failed:', error);
      alert(error.message || 'Could not connect to the server.');
    }
  }, [currentUser, favorites, navigate]);


  const persistUserSession = useCallback((userSession, rememberMe) => {
    setCurrentUser(userSession);
    try {
      const serialized = JSON.stringify(userSession);
      sessionStorage.setItem('aurevia_user_session', serialized);
      if (rememberMe) {
        localStorage.setItem('aurevia_user_session', serialized);
      } else {
        localStorage.removeItem('aurevia_user_session');
      }
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const handleSignIn = useCallback(
    async ({ email, password, rememberMe = true, isDemoQuickLogin = false }) => {
      try {
        const response = await fetch(`${API_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            password: isDemoQuickLogin ? 'Punjab@2026' : password
          })
        });
        const data = await response.json();
        if (!response.ok) return { ok: false, message: data.message || 'Login failed.' };
        persistUserSession(
          { fullName: data.user.fullName, email: data.user.email, token: data.token },
          rememberMe
        );
        return { ok: true };
      } catch {
        return { ok: false, message: 'Cannot connect to the server. Start the Aurevia backend and try again.' };
      }
    },
    [persistUserSession]
  );

  const handleRegister = useCallback(
    async ({ fullName, email, password, rememberMe = true }) => {
      try {
        const response = await fetch(`${API_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fullName, email, password })
        });
        const data = await response.json();
        if (!response.ok) return { ok: false, message: data.message || 'Registration failed.' };
        persistUserSession(
          { fullName: data.user.fullName, email: data.user.email, token: data.token },
          rememberMe
        );
        return { ok: true };
      } catch {
        return { ok: false, message: 'Cannot connect to the server. Start the Aurevia backend and try again.' };
      }
    },
    [persistUserSession]
  );

  const handleSignOut = useCallback(() => {
    setCurrentUser(null);
    try {
      sessionStorage.removeItem('aurevia_user_session');
      localStorage.removeItem('aurevia_user_session');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleHomeCityFilterChange = useCallback((nextCities) => {
    setHomeFilteredCities(nextCities);
  }, []);

  const handleHeroSearchSubmit = () => {
    const trimmed = heroSearchQuery.trim();
    if (trimmed) {
      navigate(`/places?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/places');
    }
  };

  const featuredHomeSpots = useMemo(
    () => allAttractions.filter((spot) => FEATURED_HOME_SPOT_IDS.includes(spot.id)),
    []
  );

  const favoriteSpots = useMemo(
    () => allAttractions.filter((spot) => favorites.includes(spot.id)),
    [favorites]
  );

  return (
    <div className="app-layout">
      <Navbar favoritesCount={favorites.length} currentUser={currentUser} />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <div className="home-view">
                <section className="hero-banner">
                  <div className="hero-overlay">
                    <div className="hero-eyebrow">
                      <i className="fa-solid fa-compass"></i>
                      YOUR JOURNEY THROUGH PUNJAB
                    </div>

                    <h1 className="hero-title">
                      Every corner of Punjab.
                      <span> A story waiting to be discovered.</span>
                    </h1>

                    <p className="hero-subtitle">
                      From the golden streets of Amritsar to the royal heritage of Patiala,
                      discover the places, people, and experiences that make Punjab unforgettable.
                    </p>

                    <div className="hero-search-bar">
                      <i className="fa-solid fa-magnifying-glass"></i>

                      <input
                        type="text"
                        placeholder="Search Amritsar, Patiala, forts, wetlands..."
                        value={heroSearchQuery}
                        onChange={(e) => setHeroSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleHeroSearchSubmit();
                        }}
                        aria-label="Search Punjab destinations"
                      />

                      <button type="button" onClick={handleHeroSearchSubmit}>
                        Explore Punjab
                        <i className="fa-solid fa-arrow-right"></i>
                      </button>
                    </div>

                    <div className="hero-bottom">
                      <span>
                        <i className="fa-solid fa-location-dot"></i>
                        12 curated Punjab cities
                      </span>
                      <span>
                        <i className="fa-solid fa-landmark"></i>
                        Majha, Malwa &amp; Doaba
                      </span>
                      <span>
                        <i className="fa-solid fa-map"></i>
                        Interactive travel planning
                      </span>
                    </div>
                  </div>

                  <div className="hero-decoration" aria-hidden="true">
                    <span>PUNJAB</span>
                    <span>INDIA · 30° N</span>
                  </div>
                </section>

                <section className="home-section cities-section">
                  <div className="section-header">
                    <div>
                      <span className="section-eyebrow">
                        DISCOVER THE LAND OF FIVE RIVERS
                      </span>
                      <h2>Explore Punjab</h2>
                      <p>
                        From historic citadels to sacred shrines and foothill valleys,
                        filter by region or search to begin your journey.
                      </p>
                    </div>
                    <button type="button" className="btn-link" onClick={() => navigate('/places')}>
                      Full Directory <i className="fa-solid fa-arrow-right"></i>
                    </button>
                  </div>

                  <CityFilters
                    cities={citiesData}
                    onFilterChange={handleHomeCityFilterChange}
                  />

                  <div className="cities-grid">
                    {homeFilteredCities.length > 0 ? (
                      homeFilteredCities.map((city) => (
                        <CityCard key={city.id} city={city} />
                      ))
                    ) : (
                      <div className="cities-empty-state">
                        <i className="fa-solid fa-magnifying-glass-location"></i>
                        <p>No cities matched your filter. Try another search or choose &ldquo;All&rdquo;.</p>
                      </div>
                    )}
                  </div>
                </section>

                <section className="home-section">
                  <WeatherWidget />
                </section>

                <section className="home-section" id="punjab-map">
                  <div className="section-header">
                    <div>
                      <span className="section-eyebrow">INTERACTIVE CARTOGRAPHY</span>
                      <h2>Punjab Travel Map</h2>
                      <p>
                        Click any city pin to zoom in, inspect attraction markers, and jump to its travel guide.
                      </p>
                    </div>
                    <button type="button" className="btn-link" onClick={() => navigate('/map')}>
                      Open Full Map <i className="fa-solid fa-arrow-right"></i>
                    </button>
                  </div>

                  <PunjabMap height="460px" />
                </section>

                <section className="home-section">
                  <div className="section-header">
                    <div>
                      <span className="section-eyebrow">HANDPICKED HIGHLIGHTS</span>
                      <h2>A Glimpse of Punjab</h2>
                      <p>Start with iconic landmarks across Amritsar, Patiala, Anandpur Sahib, and Bathinda.</p>
                    </div>
                    <button type="button" className="btn-link" onClick={() => navigate('/places')}>
                      View All Attractions <i className="fa-solid fa-arrow-right"></i>
                    </button>
                  </div>

                  <div className="spots-grid home-spots-grid">
                    {featuredHomeSpots.map((spot) => (
                      <AttractionCard
                        key={spot.id}
                        spot={spot}
                        isFavorite={favorites.includes(spot.id)}
                        onToggleFavorite={toggleFavorite}
                        onViewDetails={setSelectedSpot}
                        showCityBadge={true}
                      />
                    ))}
                  </div>
                </section>

                <section className="home-section home-travel-strip">
                  <div className="travel-strip-card">
                    <div>
                      <span className="section-eyebrow">ESSENTIAL TRAVEL GUIDE</span>
                      <h2>Food, Transport, Seasons &amp; Public Helplines</h2>
                      <p>
                        Prepare for your trip across Majha, Malwa, and Doaba with regional cuisine notes,
                        rail and bus connectivity, seasonal advisories, and verified public emergency numbers.
                      </p>
                    </div>
                    <div className="travel-strip-actions">
                      <button type="button" className="btn-primary" onClick={() => navigate('/travel-info')}>
                        <i className="fa-solid fa-book-open"></i> Open Travel Info
                      </button>
                      <Link to="/travel-info#enquiry-form" className="btn-secondary-outline">
                        Send Trip Enquiry
                      </Link>
                    </div>
                  </div>
                </section>

                <section className="home-planner-cta">
                  <div className="cta-content">
                    <h2>Your Next Punjab Adventure Starts Here.</h2>
                    <p>
                      Combine multiple Punjab destinations, build an adaptive day-by-day itinerary,
                      and preview rough travel budget estimates.
                    </p>
                    <button type="button" className="btn-primary" onClick={() => navigate('/planner')}>
                      <i className="fa-solid fa-calculator"></i> Open Punjab Trip Planner
                    </button>
                  </div>
                </section>
              </div>
            }
          />

          <Route
            path="/places"
            element={
              <PlacesPage
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                setSelectedSpot={setSelectedSpot}
              />
            }
          />

          <Route
            path="/places/:citySlug"
            element={
              <CityDetails
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onViewDetails={setSelectedSpot}
              />
            }
          />

          <Route
            path="/map"
            element={
              <div className="map-page-view">
                <div className="section-heading">
                  <span className="section-eyebrow">GEOGRAPHIC EXPLORER</span>
                  <h2><i className="fa-solid fa-map"></i> Interactive Punjab Map</h2>
                  <p>Browse all 12 featured Punjab cities and reveal attraction markers on click.</p>
                </div>
                <PunjabMap height="540px" />
              </div>
            }
          />

          <Route
            path="/planner"
            element={<TripPlanner onExplorePlaces={() => navigate('/places')} />}
          />

          <Route
            path="/favorites"
            element={
              <div className="favorites-view">
                <div className="section-heading">
                  <span className="section-eyebrow">SAVED BUCKET LIST</span>
                  <h2><i className="fa-solid fa-heart"></i> Your Saved Punjab Places</h2>
                  <p>Keep track of landmarks you want to visit across Punjab. Saved automatically in your browser.</p>
                </div>

                {favoriteSpots.length > 0 ? (
                  <div className="spots-grid">
                    {favoriteSpots.map((spot) => (
                      <AttractionCard
                        key={spot.id}
                        spot={spot}
                        isFavorite={true}
                        onToggleFavorite={toggleFavorite}
                        onViewDetails={setSelectedSpot}
                        showCityBadge={true}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <i className="fa-regular fa-heart"></i>
                    <h3>Your bucket list is empty</h3>
                    <p>Click the heart icon on any attraction across Punjab to save it for your trip.</p>
                    <button type="button" className="btn-primary" onClick={() => navigate('/places')}>
                      Browse Destinations &amp; Spots
                    </button>
                  </div>
                )}
              </div>
            }
          />

          <Route
            path="/travel-info"
            element={
              <div className="about-view">
                <div className="section-heading">
                  <span className="section-eyebrow">TRAVEL ESSENTIALS &amp; ENQUIRY</span>
                  <h2><i className="fa-solid fa-circle-info"></i> Punjab Travel Information</h2>
                  <p>Everything you need to plan a smooth journey across Majha, Malwa, and Doaba.</p>
                </div>

                <TravelInfo />
                <BookingForm />
              </div>
            }
          />

          <Route
            path="/about"
            element={
              <div className="about-view">
                <div className="section-heading">
                  <span className="section-eyebrow">ABOUT AUREVIA &amp; TRAVEL ESSENTIALS</span>
                  <h2><i className="fa-solid fa-circle-info"></i> Punjab Travel Information</h2>
                  <p>Everything you need to plan a smooth journey across Majha, Malwa, and Doaba.</p>
                </div>

                <TravelInfo />
                <BookingForm />
              </div>
            }
          />

          <Route
            path="/login"
            element={
              <LoginPage
                currentUser={currentUser}
                favoritesCount={favorites.length}
                onSignIn={handleSignIn}
                onRegister={handleRegister}
                onSignOut={handleSignOut}
              />
            }
          />

          <Route
            path="*"
            element={
              <div className="city-not-found">
                <i className="fa-solid fa-compass"></i>
                <h2>Page Not Found</h2>
                <p>The page you requested does not exist on Aurevia.</p>
                <div className="city-not-found-actions">
                  <Link to="/" className="btn-primary">Return Home</Link>
                  <Link to="/places" className="btn-secondary-outline">Browse Punjab</Link>
                </div>
              </div>
            }
          />
        </Routes>
      </main>

      <SpotModal
        spot={selectedSpot}
        onClose={() => setSelectedSpot(null)}
        isFavorite={selectedSpot ? favorites.includes(selectedSpot.id) : false}
        onToggleFavorite={toggleFavorite}
      />

      <Footer />
    </div>
  );
};
