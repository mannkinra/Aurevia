import React from 'react';
import {
  punjabRegions,
  punjabiFoodGuide,
  transportInfo,
  travelSeasons,
  travelEtiquetteTips,
  verifiedEmergencyContacts
} from '../data/travelInfo';

export const TravelInfo = () => {
  return (
    <div className="travel-info-wrap">
      <section className="travel-info-block">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">CULTURAL GEOGRAPHY</span>
            <h2>Regions of Punjab</h2>
            <p>Punjab&apos;s historic plains are shaped by its rivers into three distinct cultural belts.</p>
          </div>
        </div>

        <div className="about-grid">
          {punjabRegions.map((region) => (
            <article className="about-card" key={region.name}>
              <span className="info-card-kicker">{region.subtitle}</span>
              <h3>{region.name}</h3>
              <p>{region.summary}</p>
              <div className="info-cities-chips">
                {region.cities.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="travel-info-block">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">CULINARY HERITAGE</span>
            <h2>Popular Punjabi Food &amp; Specialties</h2>
            <p>Iconic flavors from Amritsar&apos;s tandoors to Malwa&apos;s heritage sweet shops.</p>
          </div>
        </div>

        <div className="info-four-grid">
          {punjabiFoodGuide.map((dish) => (
            <article className="about-card" key={dish.name}>
              <span className="info-card-kicker">{dish.region}</span>
              <h3><i className="fa-solid fa-utensils"></i> {dish.name}</h3>
              <p>{dish.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="travel-info-block">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">GETTING AROUND</span>
            <h2>Transportation in Punjab</h2>
            <p>Railways, state buses, air links, and local city transit across the state.</p>
          </div>
        </div>

        <div className="info-four-grid">
          {transportInfo.map((item) => (
            <article className="about-card" key={item.mode}>
              <h3><i className={`fa-solid ${item.icon}`}></i> {item.mode}</h3>
              <p>{item.details}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="travel-info-block">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">WHEN TO VISIT</span>
            <h2>Best Seasons to Travel</h2>
          </div>
        </div>

        <div className="info-four-grid">
          {travelSeasons.map((item) => (
            <article className="about-card" key={item.season}>
              <span className="info-card-kicker">{item.months} · {item.highlight}</span>
              <h3>{item.season}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="travel-info-block info-split-grid">
        <article className="about-card">
          <h3><i className="fa-solid fa-compass"></i> Essential Travel Tips</h3>
          <ul className="info-list">
            {travelEtiquetteTips.map((tip, idx) => (
              <li key={idx}>
                <i className="fa-solid fa-check"></i>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="about-card emergency-card">
          <h3><i className="fa-solid fa-phone-volume"></i> Public Emergency Helplines (India / Punjab)</h3>
          <ul className="emergency-list">
            {verifiedEmergencyContacts.map((contact) => (
              <li key={contact.number}>
                <div>
                  <strong>{contact.service}</strong>
                  <small>{contact.note}</small>
                </div>
                <span className="emergency-num">{contact.number}</span>
              </li>
            ))}
          </ul>
          <p className="independence-note">
            <i className="fa-solid fa-circle-info"></i> Aurevia is an independent travel-planning guide and is not affiliated with any government tourism authority.
          </p>
        </article>
      </section>
    </div>
  );
};
