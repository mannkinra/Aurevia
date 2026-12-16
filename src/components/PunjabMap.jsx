import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  mapCityLocations,
  getAttractionMarkersForCity,
  PUNJAB_MAP_CENTER,
  PUNJAB_DEFAULT_ZOOM
} from '../data/mapLocations';

export const PunjabMap = ({
  initialCitySlug = null,
  height = '470px',
  showCitySelector = true
}) => {
  const navigate = useNavigate();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const cityLayerRef = useRef(null);
  const attractionLayerRef = useRef(null);

  const [selectedCitySlug, setSelectedCitySlug] = useState(initialCitySlug);
  const [activeRegion, setActiveRegion] = useState('All');

  useEffect(() => {
    setSelectedCitySlug(initialCitySlug);
  }, [initialCitySlug]);

  const visibleCities = useMemo(() => {
    if (activeRegion === 'All') return mapCityLocations;
    return mapCityLocations.filter((c) => c.region === activeRegion);
  }, [activeRegion]);

  const selectedCity = useMemo(
    () => mapCityLocations.find((c) => c.slug === selectedCitySlug) || null,
    [selectedCitySlug]
  );

  const cityAttractions = useMemo(
    () => (selectedCitySlug ? getAttractionMarkersForCity(selectedCitySlug) : []),
    [selectedCitySlug]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: PUNJAB_MAP_CENTER,
      zoom: PUNJAB_DEFAULT_ZOOM,
      scrollWheelZoom: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(map);

    cityLayerRef.current = L.layerGroup().addTo(map);
    attractionLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    const handleResize = () => {
      map.invalidateSize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapInstanceRef.current = null;
      cityLayerRef.current = null;
      attractionLayerRef.current = null;
    };
  }, []);

  // Render city and attraction markers whenever selection or filter changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const cityLayer = cityLayerRef.current;
    const attractionLayer = attractionLayerRef.current;
    if (!map || !cityLayer || !attractionLayer) return;

    cityLayer.clearLayers();
    attractionLayer.clearLayers();

    visibleCities.forEach((city) => {
      const isSelected = city.slug === selectedCitySlug;
      const cityIcon = L.divIcon({
        className: 'aurevia-map-pin-wrap',
        html: `
          <div class="aurevia-city-pin ${isSelected ? 'selected' : ''}">
            <i class="fa-solid fa-location-dot"></i>
            <span>${city.name}</span>
          </div>
        `,
        iconSize: [110, 32],
        iconAnchor: [55, 16],
        popupAnchor: [0, -16]
      });

      const marker = L.marker(city.coordinates, { icon: cityIcon });

      const popupEl = document.createElement('div');
      popupEl.className = 'aurevia-map-popup';
      popupEl.innerHTML = `
        <div class="map-popup-region">${city.region} REGION</div>
        <h4>${city.name}</h4>
        <p>${city.tagline}</p>
        <div class="map-popup-actions">
          <button type="button" class="map-popup-btn primary" data-nav-city="${city.slug}">
            Open City Guide
          </button>
          <button type="button" class="map-popup-btn secondary" data-focus-city="${city.slug}">
            Show Attractions
          </button>
        </div>
      `;

      popupEl.querySelector('[data-nav-city]')?.addEventListener('click', () => {
        navigate(`/places/${city.slug}`);
      });

      popupEl.querySelector('[data-focus-city]')?.addEventListener('click', () => {
        setSelectedCitySlug(city.slug);
      });

      marker.bindPopup(popupEl, { maxWidth: 250 });
      marker.on('click', () => {
        setSelectedCitySlug(city.slug);
      });
      marker.addTo(cityLayer);
    });

    if (selectedCitySlug && cityAttractions.length > 0) {
      cityAttractions.forEach((spot) => {
        const spotIcon = L.divIcon({
          className: 'aurevia-map-pin-wrap',
          html: `
            <div class="aurevia-spot-pin" title="${spot.name}">
              <i class="fa-solid fa-star"></i>
            </div>
          `,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -14]
        });

        const popupEl = document.createElement('div');
        popupEl.className = 'aurevia-map-popup';
        popupEl.innerHTML = `
          <div class="map-popup-region">${spot.category}</div>
          <h4>${spot.name}</h4>
          <p>${spot.tagline}</p>
          <div class="map-popup-meta">${spot.location}</div>
          <div class="map-popup-actions">
            <button type="button" class="map-popup-btn primary" data-nav-spot="${spot.citySlug}">
              View in ${spot.cityName}
            </button>
          </div>
        `;

        popupEl.querySelector('[data-nav-spot]')?.addEventListener('click', () => {
          navigate(`/places/${spot.citySlug}`);
        });

        L.marker(spot.coordinates, { icon: spotIcon })
          .bindPopup(popupEl, { maxWidth: 250 })
          .addTo(attractionLayer);
      });

      const allPoints = [
        ...(selectedCity ? [selectedCity.coordinates] : []),
        ...cityAttractions.map((s) => s.coordinates)
      ];
      if (allPoints.length > 1) {
        map.fitBounds(L.latLngBounds(allPoints), { padding: [45, 45], maxZoom: 13 });
      } else if (selectedCity) {
        map.setView(selectedCity.coordinates, 12);
      }
    } else if (visibleCities.length > 1) {
      const bounds = L.latLngBounds(visibleCities.map((c) => c.coordinates));
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 9 });
    } else if (visibleCities.length === 1) {
      map.setView(visibleCities[0].coordinates, 11);
    }

    setTimeout(() => {
      map.invalidateSize();
    }, 150);
  }, [visibleCities, selectedCitySlug, selectedCity, cityAttractions, navigate]);

  const handleResetView = () => {
    setSelectedCitySlug(null);
    setActiveRegion('All');
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(PUNJAB_MAP_CENTER, PUNJAB_DEFAULT_ZOOM);
    }
  };

  return (
    <div className="punjab-map-shell">
      {showCitySelector && (
        <div className="punjab-map-toolbar">
          <div className="map-region-tabs" role="group" aria-label="Filter map by region">
            {['All', 'Majha', 'Malwa', 'Doaba'].map((region) => (
              <button
                key={region}
                type="button"
                className={`map-tab-btn ${activeRegion === region ? 'active' : ''}`}
                onClick={() => {
                  setActiveRegion(region);
                  setSelectedCitySlug(null);
                }}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="map-city-select-wrap">
            <select
              className="map-city-select"
              value={selectedCitySlug || ''}
              onChange={(e) => setSelectedCitySlug(e.target.value || null)}
              aria-label="Select a Punjab city on map"
            >
              <option value="">All 12 Punjab Cities</option>
              {visibleCities.map((city) => (
                <option key={city.slug} value={city.slug}>
                  {city.name} ({city.region})
                </option>
              ))}
            </select>

            {(selectedCitySlug || activeRegion !== 'All') && (
              <button type="button" className="map-reset-btn" onClick={handleResetView}>
                <i className="fa-solid fa-rotate-left"></i> Reset Map
              </button>
            )}
          </div>
        </div>
      )}

      <div className="punjab-map-layout">
        <div className="punjab-map-canvas-wrap">
          <div
            ref={mapContainerRef}
            className="punjab-leaflet-map"
            style={{ height }}
            aria-label="Interactive OpenStreetMap of Punjab destinations"
          />
          <div className="map-legend">
            <span><i className="fa-solid fa-location-dot legend-city"></i> Featured City</span>
            <span><i className="fa-solid fa-star legend-spot"></i> City Attractions (on city select)</span>
          </div>
        </div>

        <aside className="punjab-map-sidebar">
          {selectedCity ? (
            <div className="map-selected-panel">
              <span className="map-panel-eyebrow">{selectedCity.region} REGION</span>
              <h3>{selectedCity.name}</h3>
              <p className="map-panel-tagline">{selectedCity.tagline}</p>
              <p className="map-panel-desc">{selectedCity.description}</p>

              <div className="map-attractions-list">
                <h4>
                  <i className="fa-solid fa-map-pin"></i> Marked Attractions ({cityAttractions.length})
                </h4>
                <ul>
                  {cityAttractions.map((spot) => (
                    <li key={spot.id}>
                      <strong>{spot.name}</strong>
                      <span>{spot.category} • {spot.location}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="map-panel-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate(`/places/${selectedCity.slug}`)}
                >
                  Open {selectedCity.name} Guide <i className="fa-solid fa-arrow-right"></i>
                </button>
                {!initialCitySlug && (
                  <button
                    type="button"
                    className="btn-secondary-outline"
                    onClick={handleResetView}
                  >
                    Show All Punjab
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="map-overview-panel">
              <span className="map-panel-eyebrow">INTERACTIVE PUNJAB MAP</span>
              <h3>Click Any City Pin</h3>
              <p className="map-panel-desc">
                Select a destination marker on the map or choose a city below to zoom in, reveal verified attraction markers, and jump straight to its full travel guide.
              </p>
              <div className="map-quick-cities">
                {visibleCities.map((city) => (
                  <button
                    key={city.slug}
                    type="button"
                    className="map-quick-city-btn"
                    onClick={() => setSelectedCitySlug(city.slug)}
                  >
                    <span>{city.name}</span>
                    <small>{city.region}</small>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
