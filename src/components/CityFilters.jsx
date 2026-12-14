import React, { useEffect, useMemo, useState } from "react";
import "../styles/cities.css";

const REGIONS = ["All", "Majha", "Malwa", "Doaba"];

export default function CityFilters({
  cities = [],
  onFilterChange,
  initialQuery = "",
  initialRegion = "All"
}) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedRegion, setSelectedRegion] = useState(initialRegion);

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const filteredCities = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return cities.filter((city) => {
      const cityRegion = (city.region || "").toLowerCase();
      const matchesRegion =
        selectedRegion === "All" || cityRegion === selectedRegion.toLowerCase();

      if (!matchesRegion) return false;
      if (!query) return true;

      const nameMatch = (city.name || "").toLowerCase().includes(query);
      const regionMatch = cityRegion.includes(query);
      const taglineMatch = (city.tagline || "").toLowerCase().includes(query);
      const descMatch = (
        city.shortDescription ||
        city.description ||
        ""
      )
        .toLowerCase()
        .includes(query);
      const highlightsMatch = Array.isArray(city.highlights)
        ? city.highlights.some((h) => h.toLowerCase().includes(query))
        : false;

      return nameMatch || regionMatch || taglineMatch || descMatch || highlightsMatch;
    });
  }, [cities, searchQuery, selectedRegion]);

  useEffect(() => {
    if (typeof onFilterChange === "function") {
      onFilterChange(filteredCities, {
        searchQuery,
        selectedRegion
      });
    }
  }, [filteredCities, onFilterChange, searchQuery, selectedRegion]);

  return (
    <div className="city-filters" role="region" aria-label="Filter Punjab cities">
      <div className="city-search-wrap">
        <i className="fa-solid fa-magnifying-glass city-search-icon" aria-hidden="true"></i>
        <input
          type="search"
          className="city-search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search cities, regions, or highlights..."
          aria-label="Search Punjab destinations"
        />
      </div>

      <div className="region-filter-group" role="group" aria-label="Filter by Punjab region">
        {REGIONS.map((region) => {
          const isActive = selectedRegion === region;
          return (
            <button
              key={region}
              type="button"
              className={`region-filter-btn ${isActive ? "active" : ""}`}
              onClick={() => setSelectedRegion(region)}
              aria-pressed={isActive}
            >
              {region}
            </button>
          );
        })}
      </div>
    </div>
  );
}
