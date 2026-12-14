import React, { useState, useEffect, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useFavorites } from '../context/FavoritesContext';

export const PlannerPage = () => {
  const { getAllItems, loading } = useData();
  const { saveTrip } = useFavorites();

  // Wizard state (Requirement 6 & 8)
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSpotIds, setSelectedSpotIds] = useState([
    'qila-mubarak',
    'bathinda-lake',
    'rose-garden',
    'haji-rattan-dhaba'
  ]);
  const [duration, setDuration] = useState('1-day');
  const [travelStyle, setTravelStyle] = useState('heritage');
  const [travelers, setTravelers] = useState(2);

  // Budget preferences
  const [transportCostPerPerson, setTransportCostPerPerson] = useState(200);
  const [foodCostPerPerson, setFoodCostPerPerson] = useState(400);
  const [hotelCostPerRoom, setHotelCostPerRoom] = useState(1800);

  useEffect(() => {
    document.title = 'Bathinda Trip Planner & Live Budget Calculator — Aurevia';
    window.scrollTo(0, 0);
  }, []);

  const allItems = getAllItems();

  const toggleSpotSelection = (id) => {
    setSelectedSpotIds(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // Keep at least 1
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const applyPreset = (preset) => {
    if (preset === 'heritage') {
      setSelectedSpotIds(['qila-mubarak', 'damdama-sahib', 'chetak-park', 'haji-rattan-dhaba']);
    } else if (preset === 'nature') {
      setSelectedSpotIds(['bathinda-lake', 'rose-garden', 'bir-talab-zoo', 'boating-activity']);
    } else if (preset === 'food') {
      setSelectedSpotIds(['haji-rattan-dhaba', 'dhodha-sweets', 'partap-halwai', 'sharma-chaat']);
    } else if (preset === 'all') {
      setSelectedSpotIds(allItems.map(i => i.id));
    }
  };

  // Live budget calculations
  const numDays = duration === 'half-day' ? 0.5 : duration === '1-day' ? 1 : duration === '2-days' ? 2 : 3;
  const numNights = Math.max(0, Math.floor(numDays) - (duration === '1-day' ? 0 : 1));
  const numRooms = Math.ceil(travelers / 2);

  // Spot entry fees
  const totalEntryFeesPerPerson = useMemo(() => {
    return selectedSpotIds.reduce((sum, id) => {
      const spot = allItems.find(i => i.id === id);
      return sum + (typeof spot?.budget === 'number' ? spot.budget : 0);
    }, 0);
  }, [selectedSpotIds, allItems]);

  const transportTotalPerPerson = Math.round(transportCostPerPerson * (duration === 'half-day' ? 0.6 : numDays));
  const foodTotalPerPerson = Math.round(foodCostPerPerson * (duration === 'half-day' ? 0.6 : numDays));
  const hotelTotalGroup = numNights > 0 ? hotelCostPerRoom * numNights * numRooms : 0;
  const hotelTotalPerPerson = travelers > 0 ? Math.round(hotelTotalGroup / travelers) : 0;

  const costPerPerson = transportTotalPerPerson + foodTotalPerPerson + totalEntryFeesPerPerson + hotelTotalPerPerson;
  const grandTotal = costPerPerson * travelers;

  // Generate Timed Itinerary
  const selectedSpots = allItems.filter(i => selectedSpotIds.includes(i.id));

  const itineraryTimeline = useMemo(() => {
    const timeSlots = [
      { time: '09:00 AM – 11:00 AM', label: 'Morning Exploration' },
      { time: '11:30 AM – 01:30 PM', label: 'Mid-Day Experience' },
      { time: '01:30 PM – 02:30 PM', label: 'Authentic Malwa Lunch Break' },
      { time: '03:00 PM – 05:00 PM', label: 'Afternoon Discovery' },
      { time: '05:30 PM – 07:30 PM', label: 'Sunset Promenade & Treats' },
      { time: '08:00 PM – 09:30 PM', label: 'Dinner & Evening Stroll' }
    ];

    const timeline = [];
    let spotIdx = 0;

    timeSlots.forEach((slot, idx) => {
      if (idx === 2) {
        // Lunch slot
        const lunchSpot = selectedSpots.find(s => s.type === 'eatery') || {
          name: 'Haji Rattan Punjabi Dhaba',
          description: 'Savor traditional Dal Makhani, fresh tandoori rotis with white butter, and refreshing lassi.',
          image: '/assets/images/punjabi_dhaba.jpg',
          category: 'Punjabi Dhaba'
        };
        timeline.push({
          time: slot.time,
          title: `Lunch at ${lunchSpot.name}`,
          description: lunchSpot.description || 'Authentic Punjabi culinary feast.',
          image: lunchSpot.image,
          category: 'Dining Experience'
        });
      } else if (spotIdx < selectedSpots.length) {
        const spot = selectedSpots[spotIdx];
        timeline.push({
          time: slot.time,
          title: spot.name,
          description: spot.description || spot.tagline,
          image: spot.image,
          category: spot.category
        });
        spotIdx++;
      }
    });

    return timeline;
  }, [selectedSpots]);

  const handleSaveTrip = () => {
    const trip = {
      id: 'trip_' + Date.now(),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      duration,
      travelers,
      costPerPerson,
      grandTotal,
      spotsCount: selectedSpots.length,
      spots: selectedSpots.map(s => s.name)
    };
    saveTrip(trip);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="section-padding" style={{ paddingTop: '2.5rem' }}>
      <div className="container-narrow">
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }} className="no-print">
          <span className="badge badge-amber" style={{ marginBottom: '0.5rem' }}>Interactive Wizard</span>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>Bathinda Trip Planner</h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)' }}>
            Customize your experiences, calculate real-time budgets, and generate a timed itinerary on Aurevia.
          </p>
        </div>

        {/* 4-Step Progress Header */}
        <div className="wizard-steps-header no-print">
          <div className="wizard-progress-bar">
            <div
              className="wizard-progress-fill"
              style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
            ></div>
          </div>

          {[
            { num: 1, label: 'Select Spots' },
            { num: 2, label: 'Duration & Style' },
            { num: 3, label: 'Live Budget' },
            { num: 4, label: 'Itinerary' }
          ].map(step => (
            <div
              key={step.num}
              className={`wizard-step-indicator ${currentStep >= step.num ? 'active' : ''}`}
              onClick={() => setCurrentStep(step.num)}
              style={{ cursor: 'pointer' }}
            >
              <div className="step-bubble">{step.num}</div>
              <div className="step-label">{step.label}</div>
            </div>
          ))}
        </div>

        {/* STEP 1: Select Spots */}
        {currentStep === 1 && (
          <section className="wizard-step-content active">
            <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
              <div className="flex-between" style={{ marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.4rem', color: 'var(--color-navy)' }}>Step 1: Choose Bathinda Experiences</h2>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Pick monuments, lakes, dhabas, or activities to include in your trip.</p>
                </div>
                <span className="badge badge-sky" id="selected-spots-count">
                  {selectedSpotIds.length} experiences selected
                </span>
              </div>

              {/* Quick Presets */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => applyPreset('heritage')}>
                  🏰 Top Heritage
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => applyPreset('nature')}>
                  ⛵ Lakes & Nature
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => applyPreset('food')}>
                  🍲 Malwa Food Trail
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => applyPreset('all')}>
                  ✨ Select All
                </button>
              </div>

              {/* Multi-Select Spot Grid */}
              <div className="grid-2" style={{ maxHeight: '480px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                {allItems.map(spot => {
                  const isSelected = selectedSpotIds.includes(spot.id);
                  return (
                    <div
                      key={spot.id}
                      className={`select-spot-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => toggleSpotSelection(spot.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}} // handled by parent div onClick
                        style={{ accentColor: 'var(--color-sky)', width: '18px', height: '18px', pointerEvents: 'none' }}
                      />
                      <img src={spot.image} alt={spot.name} style={{ width: '56px', height: '56px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-navy)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {spot.name}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>
                          {spot.category} • {spot.priceRange || 'Free'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* STEP 2: Duration & Travel Style */}
        {currentStep === 2 && (
          <section className="wizard-step-content active">
            <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--color-navy)', marginBottom: '1.5rem' }}>Step 2: Trip Duration & Travel Style</h2>

              {/* Duration Picker */}
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.75rem' }}>Trip Duration</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
                  {[
                    { id: 'half-day', title: 'Half Day', sub: '4 - 5 Hours' },
                    { id: '1-day', title: '1 Full Day', sub: 'Day Explorer' },
                    { id: '2-days', title: '2 Days', sub: 'Weekend Escape' },
                    { id: '3-days', title: '3 Days', sub: 'Deep Malwa Tour' }
                  ].map(d => (
                    <div
                      key={d.id}
                      className={`duration-pill select-spot-card ${duration === d.id ? 'selected' : ''}`}
                      onClick={() => setDuration(d.id)}
                      style={{ textAlign: 'center', justifyContent: 'center', cursor: 'pointer' }}
                    >
                      <div>
                        <strong>{d.title}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{d.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Travel Style */}
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.75rem' }}>Travel Style & Interests</label>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {[
                    { id: 'heritage', label: '🏛 Heritage & History Buff' },
                    { id: 'food', label: '🍲 Malwa Food & Sweet Crawl' },
                    { id: 'family', label: '👨‍👩‍👧 Family & Leisure' },
                    { id: 'budget', label: '🎒 Budget Explorer' },
                    { id: 'photo', label: '📸 Photography & Vlogging' }
                  ].map(st => (
                    <button
                      key={st.id}
                      type="button"
                      className={`style-pill btn btn-secondary btn-sm ${travelStyle === st.id ? 'active' : ''}`}
                      onClick={() => setTravelStyle(st.id)}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Travelers Slider (Requirement 8) */}
              <div>
                <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                  <label style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Number of Travelers</label>
                  <span style={{ fontWeight: 700, color: 'var(--color-sky-hover)' }}>{travelers} People</span>
                </div>
                <input
                  type="range"
                  className="custom-range"
                  min="1"
                  max="10"
                  step="1"
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                />
              </div>
            </div>
          </section>
        )}

        {/* STEP 3: Live Budget Calculator */}
        {currentStep === 3 && (
          <section className="wizard-step-content active">
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '2rem', alignItems: 'flex-start' }}>
              {/* Form Options */}
              <div className="budget-calc-box">
                <h2 style={{ fontSize: '1.35rem', color: 'var(--color-navy)', marginBottom: '1.5rem' }}>
                  <i className="fas fa-calculator" style={{ color: 'var(--color-sky)' }}></i> Travel Preferences
                </h2>

                {/* Transport radio options */}
                <div className="calc-slider-group">
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--color-navy)' }}>
                    Local Transport Mode
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {[
                      { val: 60, title: 'E-Rickshaws & Local Shared', sub: '₹60/day/person' },
                      { val: 200, title: 'Private Auto Rickshaw', sub: '₹200/day/person' },
                      { val: 600, title: 'Private AC Cab / Taxi', sub: '₹600/day/person' }
                    ].map(opt => (
                      <label key={opt.val} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.92rem' }}>
                        <input
                          type="radio"
                          name="transport-option"
                          checked={transportCostPerPerson === opt.val}
                          onChange={() => setTransportCostPerPerson(opt.val)}
                          style={{ accentColor: 'var(--color-sky)' }}
                        />
                        <span><strong>{opt.title}</strong> ({opt.sub})</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Dining options */}
                <div className="calc-slider-group">
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--color-navy)' }}>
                    Dining & Food Style
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {[
                      { val: 150, title: 'Street Food & Light Chaat', sub: '₹150/day/person' },
                      { val: 400, title: 'Authentic Malwa Dhaba Feasts', sub: '₹400/day/person' },
                      { val: 900, title: 'Upscale Dining & Rooftops', sub: '₹900/day/person' }
                    ].map(opt => (
                      <label key={opt.val} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.92rem' }}>
                        <input
                          type="radio"
                          name="food-option"
                          checked={foodCostPerPerson === opt.val}
                          onChange={() => setFoodCostPerPerson(opt.val)}
                          style={{ accentColor: 'var(--color-sky)' }}
                        />
                        <span><strong>{opt.title}</strong> ({opt.sub})</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Hotel options (for multi-day) */}
                {(duration === '2-days' || duration === '3-days') && (
                  <div className="calc-slider-group">
                    <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--color-navy)' }}>
                      Hotel Stay (Nightly per Room)
                    </label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {[
                        { val: 800, title: 'Budget Guest House / Lodge', sub: '₹800/night' },
                        { val: 1800, title: 'Comfort Hotel / OYO Townhouse', sub: '₹1,800/night' },
                        { val: 3500, title: 'Premium Resort / Bahia Fort', sub: '₹3,500/night' }
                      ].map(opt => (
                        <label key={opt.val} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.92rem' }}>
                          <input
                            type="radio"
                            name="hotel-option"
                            checked={hotelCostPerRoom === opt.val}
                            onChange={() => setHotelCostPerRoom(opt.val)}
                            style={{ accentColor: 'var(--color-sky)' }}
                          />
                          <span><strong>{opt.title}</strong> ({opt.sub})</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Dynamic Live Cost Summary Card */}
              <div className="budget-summary-card">
                <span className="badge badge-amber" style={{ marginBottom: '0.75rem' }}>Live Real-Time Cost</span>
                <div style={{ fontSize: '0.9rem', color: '#cbd5e1', textTransform: 'uppercase', fontWeight: 700 }}>Est. Cost Per Person</div>
                <div className="total-budget-amount">₹{costPerPerson.toLocaleString('en-IN')}</div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '1rem', marginTop: '1rem' }}>
                  <div className="flex-between" style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                    <span>Total Group Estimate ({travelers} travelers):</span>
                    <span style={{ color: 'var(--color-amber)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>

                  {/* Breakdown */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem', color: '#cbd5e1' }}>
                    <div className="flex-between">
                      <span><i className="fas fa-taxi"></i> Local Transport:</span>
                      <strong>₹{transportTotalPerPerson.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex-between">
                      <span><i className="fas fa-utensils"></i> Dining & Meals:</span>
                      <strong>₹{foodTotalPerPerson.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex-between">
                      <span><i className="fas fa-ticket-alt"></i> Entry & Activity Fees:</span>
                      <strong>₹{totalEntryFeesPerPerson.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex-between">
                      <span><i className="fas fa-bed"></i> Accommodation:</span>
                      <strong>₹{hotelTotalPerPerson.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* STEP 4: Timed Itinerary */}
        {currentStep === 4 && (
          <section className="wizard-step-content active" id="printable-itinerary">
            <div style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '2.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div className="flex-between" style={{ marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem' }}>
                <div>
                  <span className="badge badge-sky" style={{ marginBottom: '0.5rem' }}>Personalized Plan</span>
                  <h2 style={{ fontSize: '1.8rem', color: 'var(--color-navy)' }}>Your Custom Bathinda Itinerary</h2>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>
                    Duration: <strong>{duration.replace('-', ' ').toUpperCase()}</strong> • Group: <strong>{travelers} People</strong> • Total: <strong>₹{grandTotal.toLocaleString('en-IN')}</strong>
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }} className="no-print">
                  <button type="button" className="btn btn-primary" onClick={handleSaveTrip}>
                    <i className="fas fa-bookmark"></i>
                    <span>Save Trip to My Plans</span>
                  </button>

                  <button type="button" className="btn btn-secondary" onClick={handlePrint}>
                    <i className="fas fa-print"></i>
                    <span>Print / PDF</span>
                  </button>
                </div>
              </div>

              {/* Timeline schedule */}
              <div id="generated-itinerary-timeline">
                {itineraryTimeline.map((item, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <div className="timeline-time">{item.time}</div>
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                        {item.image && (
                          <img src={item.image} alt={item.title} style={{ width: '80px', height: '60px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
                        )}
                        <div style={{ flex: 1 }}>
                          <h4 style={{ fontSize: '1.1rem', color: 'var(--color-navy)', marginBottom: '0.2rem' }}>{item.title}</h4>
                          <span className="badge badge-amber" style={{ fontSize: '0.75rem', marginBottom: '0.4rem' }}>{item.category}</span>
                          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', margin: 0 }}>{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Wizard Bottom Controls */}
        <div className="flex-between no-print" style={{ marginTop: '2rem' }}>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ visibility: currentStep > 1 ? 'visible' : 'hidden' }}
            onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
          >
            <i className="fas fa-arrow-left"></i>
            <span>Previous Step</span>
          </button>

          {currentStep < 4 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setCurrentStep(prev => Math.min(4, prev + 1))}
            >
              <span>Continue</span>
              <i className="fas fa-arrow-right"></i>
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-accent"
              onClick={() => setCurrentStep(1)}
            >
              <i className="fas fa-redo"></i>
              <span>Start New Plan</span>
            </button>
          )}
        </div>
      </div>
    </main>
  );
};
