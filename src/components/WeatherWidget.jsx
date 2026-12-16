import React, { useState, useEffect, useCallback } from 'react';
import { citiesData } from '../cities';
import { cityCoordinates } from '../data/mapLocations';

const WMO_WEATHER_MAP = {
  0: { label: 'Clear Sky', icon: 'fa-sun' },
  1: { label: 'Mainly Clear', icon: 'fa-cloud-sun' },
  2: { label: 'Partly Cloudy', icon: 'fa-cloud-sun' },
  3: { label: 'Overcast', icon: 'fa-cloud' },
  45: { label: 'Foggy', icon: 'fa-smog' },
  48: { label: 'Depositing Rime Fog', icon: 'fa-smog' },
  51: { label: 'Light Drizzle', icon: 'fa-cloud-rain' },
  53: { label: 'Moderate Drizzle', icon: 'fa-cloud-rain' },
  55: { label: 'Dense Drizzle', icon: 'fa-cloud-rain' },
  61: { label: 'Slight Rain', icon: 'fa-cloud-showers-heavy' },
  63: { label: 'Moderate Rain', icon: 'fa-cloud-showers-heavy' },
  65: { label: 'Heavy Rain', icon: 'fa-cloud-showers-heavy' },
  71: { label: 'Light Snow', icon: 'fa-snowflake' },
  80: { label: 'Rain Showers', icon: 'fa-cloud-sun-rain' },
  81: { label: 'Moderate Showers', icon: 'fa-cloud-showers-heavy' },
  82: { label: 'Heavy Showers', icon: 'fa-cloud-showers-heavy' },
  95: { label: 'Thunderstorm', icon: 'fa-cloud-bolt' },
  96: { label: 'Thunderstorm & Hail', icon: 'fa-cloud-bolt' },
  99: { label: 'Severe Thunderstorm', icon: 'fa-cloud-bolt' }
};

export const WeatherWidget = ({ defaultCitySlug = 'amritsar' }) => {
  const [selectedSlug, setSelectedSlug] = useState(defaultCitySlug);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const selectedCity =
    citiesData.find((c) => c.slug === selectedSlug) || citiesData[0];

  const fetchWeather = useCallback(async (slug, signal) => {
    const coords = cityCoordinates[slug];
    if (!coords) {
      setError('Coordinates unavailable for this destination.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [lat, lon] = coords;
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FKolkata`;
      const response = await fetch(url, { signal });
      if (!response.ok) {
        throw new Error(`Weather service returned status ${response.status}`);
      }
      const data = await response.json();
      if (!data.current) {
        throw new Error('Weather data unavailable');
      }
      setWeather(data.current);
      setLoading(false);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError('Live weather could not be loaded right now.');
      setWeather(null);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchWeather(selectedSlug, controller.signal);
    return () => controller.abort();
  }, [selectedSlug, fetchWeather]);

  const weatherMeta =
    weather && WMO_WEATHER_MAP[weather.weather_code]
      ? WMO_WEATHER_MAP[weather.weather_code]
      : { label: 'Conditions Available', icon: 'fa-cloud-sun' };

  return (
    <section className="weather-section" aria-label="Punjab live city weather">
      <div className="weather-widget">
        <div className="weather-selector-col">
          <span className="weather-eyebrow">PUNJAB WEATHER</span>
          <div className="weather-select-wrap">
            <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
            <select
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="weather-city-select"
              aria-label="Select Punjab city for weather"
            >
              {citiesData.map((city) => (
                <option key={city.slug} value={city.slug}>
                  {city.name} ({city.region})
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading && (
          <div className="weather-status-row">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <span>Loading {selectedCity.name} weather from Open-Meteo...</span>
          </div>
        )}

        {!loading && error && (
          <div className="weather-fallback-row">
            <div className="weather-fallback-msg">
              <i className="fa-solid fa-cloud-exclamation"></i>
              <div>
                <strong>{error}</strong>
                <span>
                  Seasonal note for {selectedCity.name}: Oct–Mar is generally pleasant (10°C–24°C); May–Jun can exceed 40°C.
                </span>
              </div>
            </div>
            <button
              type="button"
              className="weather-retry-btn"
              onClick={() => fetchWeather(selectedSlug)}
            >
              <i className="fa-solid fa-rotate-right"></i> Retry
            </button>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            <div className="weather-main-readout">
              <div className="weather-icon-badge" aria-hidden="true">
                <i className={`fa-solid ${weatherMeta.icon}`}></i>
              </div>
              <div className="weather-info">
                <span className="weather-temp">{Math.round(weather.temperature_2m)}°C</span>
                <span className="weather-desc">{weatherMeta.label}</span>
              </div>
            </div>

            <div className="weather-details">
              <span>
                <i className="fa-solid fa-droplet"></i>
                Humidity: {Math.round(weather.relative_humidity_2m)}%
              </span>
              <span>
                <i className="fa-solid fa-wind"></i>
                Wind: {Math.round(weather.wind_speed_10m)} km/h
              </span>
              <span className="weather-source-note">
                <i className="fa-solid fa-tower-broadcast"></i>
                Open-Meteo Live
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
