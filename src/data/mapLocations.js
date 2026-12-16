import { citiesData } from "../cities.js";
import { cityDetailsData } from "./cityDetails.js";

// Verified geographic coordinates (latitude, longitude) for Punjab's 12 featured destinations
export const cityCoordinates = {
  amritsar: [31.6340, 74.8723],
  patiala: [30.3398, 76.3869],
  bathinda: [30.2110, 74.9455],
  ludhiana: [30.9010, 75.8573],
  jalandhar: [31.3256, 75.5792],
  kapurthala: [31.3801, 75.3811],
  "anandpur-sahib": [31.2393, 76.5025],
  pathankot: [32.2748, 75.6529],
  rupnagar: [30.9659, 76.5230],
  faridkot: [30.6740, 74.7558],
  ferozepur: [30.9181, 74.6161],
  hoshiarpur: [31.5372, 75.9127]
};

export const PUNJAB_MAP_CENTER = [31.1471, 75.3412];
export const PUNJAB_DEFAULT_ZOOM = 8;

export const mapCityLocations = citiesData.map((city) => ({
  slug: city.slug,
  id: city.id,
  name: city.name,
  region: city.region,
  tagline: city.tagline,
  description: city.description,
  image: city.image,
  highlights: city.highlights,
  coordinates: cityCoordinates[city.slug] || null
})).filter((item) => Array.isArray(item.coordinates));

export const getAttractionMarkersForCity = (citySlug) => {
  const guide = cityDetailsData[citySlug];
  if (!guide) return [];
  return guide.attractions.filter(
    (spot) => Array.isArray(spot.coordinates) && spot.coordinates.length === 2
  );
};
