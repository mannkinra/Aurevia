import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { citiesData } from '../cities';
import { cityDetailsData } from '../data/cityDetails';

const STYLE_RATES = {
  budget: {
    label: 'Budget',
    stayPerRoomNight: 1200,
    foodPerPersonDay: 450,
    localTransportPerPersonDay: 300,
    intercityPerPersonHop: 450,
    note: 'Guesthouses / budget hotels, dhabas & public buses/autos'
  },
  standard: {
    label: 'Standard',
    stayPerRoomNight: 2800,
    foodPerPersonDay: 900,
    localTransportPerPersonDay: 650,
    intercityPerPersonHop: 950,
    note: '3-star hotels, casual restaurants & cabs / AC rail'
  },
  luxury: {
    label: 'Luxury',
    stayPerRoomNight: 6500,
    foodPerPersonDay: 1800,
    localTransportPerPersonDay: 1400,
    intercityPerPersonHop: 2000,
    note: 'Heritage/4–5 star stays, fine dining & private chauffeur cab'
  }
};

export const TripPlanner = ({ onExplorePlaces }) => {
  const [searchParams] = useSearchParams();
  const initialCityParam = searchParams.get('city');

  const [selectedSlugs, setSelectedSlugs] = useState(() => {
    if (initialCityParam && cityDetailsData[initialCityParam]) {
      return [initialCityParam];
    }
    return ['amritsar', 'patiala'];
  });

  useEffect(() => {
    if (initialCityParam && cityDetailsData[initialCityParam]) {
      setSelectedSlugs((prev) =>
        prev.includes(initialCityParam) ? prev : [initialCityParam, ...prev]
      );
    }
  }, [initialCityParam]);

  const [days, setDays] = useState(3);
  const [travelers, setTravelers] = useState(2);
  const [style, setStyle] = useState('standard');

  const toggleCity = (slug) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const moveCity = (index, direction) => {
    setSelectedSlugs((prev) => {
      const next = [...prev];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= next.length) return prev;
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  };

  const selectedCities = useMemo(
    () => selectedSlugs.map((slug) => cityDetailsData[slug]).filter(Boolean),
    [selectedSlugs]
  );

  const rates = STYLE_RATES[style];
  const roomsNeeded = Math.ceil(travelers / 2);
  const destinationHops = Math.max(0, selectedCities.length - 1);

  const stayCost = selectedCities.length > 0 ? rates.stayPerRoomNight * days * roomsNeeded : 0;
  const foodCost = selectedCities.length > 0 ? rates.foodPerPersonDay * days * travelers : 0;
  const localTransportCost =
    selectedCities.length > 0 ? rates.localTransportPerPersonDay * days * travelers : 0;
  const intercityCost =
    selectedCities.length > 1 ? rates.intercityPerPersonHop * destinationHops * travelers : 0;
  const transportTotal = localTransportCost + intercityCost;
  const totalBudget = stayCost + foodCost + transportTotal;

  // Build adaptive day-by-day itinerary across selected cities
  const itineraryDays = useMemo(() => {
    if (selectedCities.length === 0) return [];

    const schedule = [];
    for (let dayIndex = 0; dayIndex < days; dayIndex++) {
      const cityIndex = Math.min(
        selectedCities.length - 1,
        Math.floor((dayIndex * selectedCities.length) / days)
      );
      const city = selectedCities[cityIndex];
      const prevCityIndex =
        dayIndex > 0
          ? Math.min(
              selectedCities.length - 1,
              Math.floor(((dayIndex - 1) * selectedCities.length) / days)
            )
          : -1;
      const isArrivalFromPrev = prevCityIndex !== -1 && prevCityIndex !== cityIndex;

      // Pick attractions for this day within the city
      const daysAssignedToThisCity = [];
      for (let d = 0; d < days; d++) {
        const mappedIdx = Math.min(
          selectedCities.length - 1,
          Math.floor((d * selectedCities.length) / days)
        );
        if (mappedIdx === cityIndex) daysAssignedToThisCity.push(d);
      }
      const nthDayInCity = daysAssignedToThisCity.indexOf(dayIndex);
      const totalDaysInCity = daysAssignedToThisCity.length;

      const spots = city.attractions || [];
      const chunkSize = Math.max(1, Math.ceil(spots.length / totalDaysInCity));
      const startSpot = nthDayInCity * chunkSize;
      const daySpots = spots.slice(startSpot, startSpot + chunkSize);
      const fallbackSpots = daySpots.length > 0 ? daySpots : spots.slice(0, 2);

      const foodPick = city.localFood?.[nthDayInCity % (city.localFood?.length || 1)];

      schedule.push({
        dayNumber: dayIndex + 1,
        city,
        isTransitDay: isArrivalFromPrev,
        previousCity: isArrivalFromPrev ? selectedCities[prevCityIndex] : null,
        spots: fallbackSpots,
        foodPick
      });
    }
    return schedule;
  }, [selectedCities, days]);

  return (
    <div className="planner-container">
      <div className="section-heading">
        <span className="section-eyebrow">PUNJAB ITINERARY &amp; BUDGET STUDIO</span>
        <h2><i className="fa-solid fa-calculator"></i> Punjab Trip Planner</h2>
        <p>Select one or more Punjab destinations, customize duration and travel style, and preview an adaptive itinerary with rough cost estimates.</p>
      </div>

      <div className="planner-card">
        <div className="planner-section-block">
          <div className="planner-block-header">
            <label><i className="fa-solid fa-map-location-dot"></i> 1. Choose Your Punjab Destinations ({selectedCities.length} selected)</label>
            {selectedCities.length > 0 && (
              <button
                type="button"
                className="planner-text-btn"
                onClick={() => setSelectedSlugs([])}
              >
                Clear All
              </button>
            )}
          </div>

          <div className="planner-city-pills">
            {citiesData.map((city) => {
              const isSelected = selectedSlugs.includes(city.slug);
              return (
                <button
                  key={city.slug}
                  type="button"
                  className={`planner-city-chip ${isSelected ? 'selected' : ''}`}
                  onClick={() => toggleCity(city.slug)}
                  aria-pressed={isSelected}
                >
                  <i className={`fa-solid ${isSelected ? 'fa-check' : 'fa-plus'}`}></i>
                  <span>{city.name}</span>
                  <small>{city.region}</small>
                </button>
              );
            })}
          </div>

          {selectedCities.length > 0 && (
            <div className="planner-selected-route">
              <span className="route-label">Your Route Order:</span>
              <div className="route-stops-list">
                {selectedCities.map((city, idx) => (
                  <div className="route-stop-chip" key={city.slug}>
                    <span className="route-stop-num">{idx + 1}</span>
                    <Link to={`/places/${city.slug}`} className="route-stop-name">
                      {city.name}
                    </Link>
                    <div className="route-stop-controls">
                      <button
                        type="button"
                        onClick={() => moveCity(idx, -1)}
                        disabled={idx === 0}
                        title="Move earlier"
                        aria-label={`Move ${city.name} earlier`}
                      >
                        <i className="fa-solid fa-chevron-up"></i>
                      </button>
                      <button
                        type="button"
                        onClick={() => moveCity(idx, 1)}
                        disabled={idx === selectedCities.length - 1}
                        title="Move later"
                        aria-label={`Move ${city.name} later`}
                      >
                        <i className="fa-solid fa-chevron-down"></i>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCity(city.slug)}
                        title="Remove destination"
                        aria-label={`Remove ${city.name}`}
                      >
                        <i className="fa-solid fa-xmark"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="planner-inputs-grid">
          <div className="form-group">
            <label><i className="fa-solid fa-calendar-days"></i> 2. Trip Duration (Days)</label>
            <div className="pill-group">
              {[2, 3, 5, 7].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`pill-btn ${days === d ? 'active' : ''}`}
                  onClick={() => setDays(d)}
                >
                  {d}D
                </button>
              ))}
              <input
                type="number"
                min="1"
                max="14"
                value={days}
                onChange={(e) => setDays(Math.min(14, Math.max(1, parseInt(e.target.value, 10) || 1)))}
                className="planner-input planner-days-input"
                aria-label="Custom number of days"
              />
            </div>
          </div>

          <div className="form-group">
            <label><i className="fa-solid fa-users"></i> 3. Number of Travelers</label>
            <input
              type="number"
              min="1"
              max="15"
              value={travelers}
              onChange={(e) => setTravelers(Math.min(15, Math.max(1, parseInt(e.target.value, 10) || 1)))}
              className="planner-input"
            />
          </div>

          <div className="form-group">
            <label><i className="fa-solid fa-gem"></i> 4. Travel Style</label>
            <div className="pill-group">
              {Object.entries(STYLE_RATES).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  className={`pill-btn ${style === key ? 'active' : ''}`}
                  onClick={() => setStyle(key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <small className="planner-style-hint">{rates.note}</small>
          </div>
        </div>

        {selectedCities.length === 0 ? (
          <div className="empty-state planner-empty">
            <i className="fa-solid fa-map-pin"></i>
            <h3>Select at least one Punjab destination</h3>
            <p>Pick one or more cities above to generate a tailored itinerary and estimated budget.</p>
          </div>
        ) : (
          <>
            <div className="budget-summary-box">
              <div className="budget-box-head">
                <h3><i className="fa-solid fa-indian-rupee-sign"></i> Estimated Budget Breakdown</h3>
                <span className="estimate-badge">ESTIMATE ONLY · NOT A QUOTE</span>
              </div>

              <div className="budget-row">
                <span>
                  <i className="fa-solid fa-hotel"></i> Accommodation Est. ({roomsNeeded} {roomsNeeded === 1 ? 'room' : 'rooms'} × {days} {days === 1 ? 'night' : 'nights'} @ ₹{rates.stayPerRoomNight.toLocaleString('en-IN')})
                </span>
                <strong>₹{stayCost.toLocaleString('en-IN')}</strong>
              </div>

              <div className="budget-row">
                <span>
                  <i className="fa-solid fa-utensils"></i> Food &amp; Dining Est. ({travelers} {travelers === 1 ? 'person' : 'people'} × {days} days @ ₹{rates.foodPerPersonDay.toLocaleString('en-IN')}/day)
                </span>
                <strong>₹{foodCost.toLocaleString('en-IN')}</strong>
              </div>

              <div className="budget-row">
                <span>
                  <i className="fa-solid fa-car-side"></i> Local &amp; Intercity Transport Est. ({destinationHops} {destinationHops === 1 ? 'intercity hop' : 'intercity hops'})
                </span>
                <strong>₹{transportTotal.toLocaleString('en-IN')}</strong>
              </div>

              <div className="budget-total">
                <span>Estimated Total Trip Budget:</span>
                <span className="total-amount">₹{totalBudget.toLocaleString('en-IN')}</span>
              </div>

              <p className="budget-disclaimer">
                <i className="fa-solid fa-circle-info"></i>{' '}
                <strong>Estimate Limitations:</strong> Figures above are configurable planning averages in INR—not guaranteed or live market prices. They exclude travel into Punjab (flights/long-distance trains), seasonal festival surges (such as Baisakhi or Hola Mohalla), monument camera fees, and shopping.
              </p>
            </div>

            <div className="itinerary-box">
              <h3>
                <i className="fa-solid fa-route"></i> Suggested {days}-Day Itinerary ({selectedCities.map((c) => c.name).join(' → ')})
              </h3>

              <div className="timeline">
                {itineraryDays.map((item) => (
                  <div className="timeline-item" key={item.dayNumber}>
                    <span className="timeline-day">Day {item.dayNumber}</span>
                    <div className="timeline-body">
                      <div className="timeline-title-row">
                        <strong>
                          {item.isTransitDay
                            ? `Travel from ${item.previousCity.name} to ${item.city.name}`
                            : `Explore ${item.city.name} (${item.city.region})`}
                        </strong>
                        <Link to={`/places/${item.city.slug}`} className="timeline-city-link">
                          City Guide <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                      </div>
                      <p>
                        Visit{' '}
                        {item.spots.map((s, idx) => (
                          <React.Fragment key={s.id}>
                            <em>{s.name}</em>
                            {idx < item.spots.length - 1 ? ', ' : ''}
                          </React.Fragment>
                        ))}
                        {item.foodPick ? `. Try ${item.foodPick.name} for a local meal.` : '.'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="planner-action">
              <button type="button" className="btn-primary" onClick={onExplorePlaces}>
                Explore All Destinations <i className="fa-solid fa-arrow-right"></i>
              </button>
              <Link to="/travel-info#enquiry-form" className="btn-secondary-outline">
                Send a Trip Enquiry <i className="fa-solid fa-paper-plane"></i>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
