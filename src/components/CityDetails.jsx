import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { citiesData } from '../cities';
import { getCityGuideBySlug } from '../data/cityDetails';
import { AttractionCard } from './AttractionCard';
import { PunjabMap } from './PunjabMap';

export const CityDetails = ({ favorites = [], onToggleFavorite, onViewDetails }) => {
  const { citySlug } = useParams();
  const navigate = useNavigate();

  const citySummary = citiesData.find((item) => item.slug === citySlug);
  const guide = getCityGuideBySlug(citySlug);

  if (!citySummary || !guide) {
    return (
      <div className="city-not-found">
        <i className="fa-solid fa-compass"></i>
        <h2>Destination not found</h2>
        <p>We couldn&apos;t find the Punjab destination you&apos;re looking for.</p>
        <div className="city-not-found-actions">
          <Link to="/places" className="btn-primary">
            Browse All Destinations
          </Link>
          <Link to="/" className="btn-secondary-outline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="city-details-page">
      <section className="city-details-hero">
        <div className="city-details-hero-media" aria-hidden="true">
          <img
            src={guide.heroImage || citySummary.image}
            alt={`${guide.name} landmark`}
            className="city-details-hero-img"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="city-details-hero-scrim"></div>
        </div>

        <div className="city-details-hero-inner">
          <Link to="/places" className="city-details-back">
            <i className="fa-solid fa-arrow-left"></i> Back to Destinations
          </Link>

          <span className="city-details-region">{guide.region} REGION · {guide.districtNote}</span>

          <h1>{guide.name}</h1>
          <p className="city-details-tagline">{citySummary.tagline}</p>
          <p className="city-details-description">{guide.introduction}</p>

          <div className="city-hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate(`/planner?city=${guide.slug}`)}
            >
              <i className="fa-solid fa-route"></i> Plan a Trip to {guide.name}
            </button>
            <a href="#city-attractions" className="btn-secondary-outline">
              <i className="fa-solid fa-landmark"></i> Explore Attractions ({guide.attractions.length})
            </a>
          </div>
        </div>

        {citySummary.imageSource && (
          <a
            href={citySummary.imageSource}
            target="_blank"
            rel="noreferrer"
            className="city-details-photo-credit"
          >
            Photo credit: {citySummary.imageCredit}
          </a>
        )}
      </section>

      <div className="city-details-content">
        <section className="city-facts-strip" aria-label="Quick city facts">
          <div className="city-fact-card">
            <i className="fa-solid fa-map"></i>
            <div>
              <strong>Cultural Region</strong>
              <span>{guide.region}, Punjab</span>
            </div>
          </div>
          <div className="city-fact-card">
            <i className="fa-solid fa-calendar-days"></i>
            <div>
              <strong>Best Time to Visit</strong>
              <span>{guide.bestTimeToVisit}</span>
            </div>
          </div>
          <div className="city-fact-card">
            <i className="fa-solid fa-hourglass-half"></i>
            <div>
              <strong>Suggested Stay</strong>
              <span>{guide.idealDuration}</span>
            </div>
          </div>
          <div className="city-fact-card">
            <i className="fa-solid fa-star"></i>
            <div>
              <strong>Top Attractions</strong>
              <span>{guide.attractions.length} Curated Places</span>
            </div>
          </div>
        </section>

        <section id="city-attractions" className="city-guide-section">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">CURATED ATTRACTIONS</span>
              <h2>Places to Visit in {guide.name}</h2>
              <p>
                Click the heart icon to save spots to your bucket list, or open any card for timings, fees, and visitor details.
              </p>
            </div>
          </div>

          <div className="spots-grid">
            {guide.attractions.map((spot) => (
              <AttractionCard
                key={spot.id}
                spot={spot}
                isFavorite={favorites.includes(spot.id)}
                onToggleFavorite={onToggleFavorite}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </section>

        <section className="city-guide-section">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">FOOD & LOCAL CULTURE</span>
              <h2>What to Eat in {guide.name}</h2>
              <p>Regional dishes, sweets, and culinary traditions to look out for during your visit.</p>
            </div>
          </div>

          <div className="city-food-grid">
            {guide.localFood.map((dish) => (
              <div className="city-info-card" key={dish.name}>
                <div className="city-info-icon">
                  <i className="fa-solid fa-utensils"></i>
                </div>
                <h3>{dish.name}</h3>
                <p>{dish.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="city-guide-section">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">PRACTICAL GUIDANCE</span>
              <h2>Travel Tips for {guide.name}</h2>
            </div>
          </div>

          <ul className="city-tips-list">
            {guide.travelTips.map((tip, index) => (
              <li key={index}>
                <i className="fa-solid fa-circle-check"></i>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="city-guide-section">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">INTERACTIVE MAP</span>
              <h2>{guide.name} Attractions on the Map</h2>
              <p>Explore verified locations across {guide.name} or switch to another Punjab city.</p>
            </div>
          </div>

          <PunjabMap initialCitySlug={guide.slug} height="400px" showCitySelector={false} />
        </section>

        <div className="city-bottom-nav">
          <Link to="/" className="city-details-explore-more">
            <i className="fa-solid fa-compass"></i> Explore all 12 Punjab destinations
          </Link>
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate(`/planner?city=${guide.slug}`)}
          >
            <i className="fa-solid fa-calculator"></i> Estimate Trip Budget for {guide.name}
          </button>
        </div>
      </div>
    </div>
  );
};
