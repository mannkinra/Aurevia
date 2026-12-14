import React from "react";
import { Link } from "react-router-dom";
import { getCitySlug } from "../cities";
import "../styles/cities.css";

const FALLBACK_IMAGE = "/assets/images/hero_bathinda_lake.jpg";

export function CityCard({ city, onSelect }) {
  if (!city) return null;

  const slug = city.slug || getCitySlug(city.name);
  const imageSrc = city.image || city.photo || city.img || FALLBACK_IMAGE;
  const regionLabel = city.region || "Punjab";
  const description =
    city.tagline ||
    city.shortDescription ||
    city.description ||
    `Explore landmarks, culture, and travel highlights in ${city.name}.`;

  const cardBody = (
    <article className="city-card">
      <div className="city-card-image-wrap">
        <img
          src={imageSrc}
          alt={`${city.name}, ${regionLabel} region, Punjab`}
          className="city-card-image"
          loading="lazy"
          onError={(e) => {
            if (!e.currentTarget.dataset.fallbackApplied) {
              e.currentTarget.dataset.fallbackApplied = "true";
              e.currentTarget.src = FALLBACK_IMAGE;
            }
          }}
        />
      </div>

      <div className="city-card-body">
        <div className="city-card-badges">
          <span className="city-region-badge">{regionLabel}</span>
        </div>
        <h3 className="city-card-title">{city.name}</h3>
        <p className="city-card-desc">{description}</p>
        <div className="city-card-meta">
          <span>Explore Guide</span>
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </div>
      </div>
    </article>
  );

  if (typeof onSelect === "function") {
    return (
      <div
        className="city-card-link"
        onClick={() => onSelect(city)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(city);
          }
        }}
      >
        {cardBody}
      </div>
    );
  }

  return (
    <Link to={`/places/${slug}`} className="city-card-link">
      {cardBody}
    </Link>
  );
}

export default CityCard;
