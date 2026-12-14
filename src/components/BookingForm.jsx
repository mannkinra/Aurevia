import React, { useState } from 'react';
import { citiesData } from '../cities';

export const BookingForm = () => {
  const todayIso = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: 'Amritsar',
    date: '',
    visitors: '2',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name (at least 2 characters)';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email (e.g., name@example.com)';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your 10-digit phone number';
    } else if (digitsOnly.length !== 10) {
      newErrors.phone = 'Phone number must contain exactly 10 digits';
    }

    if (!formData.destination) {
      newErrors.destination = 'Please choose a destination';
    }

    if (!formData.date) {
      newErrors.date = 'Please select your preferred travel date';
    } else if (formData.date < todayIso) {
      newErrors.date = 'Travel date cannot be in the past';
    }

    const numTravelers = parseInt(formData.visitors, 10);
    if (Number.isNaN(numTravelers) || numTravelers < 1 || numTravelers > 30) {
      newErrors.visitors = 'Enter between 1 and 30 travelers';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      destination: 'Amritsar',
      date: '',
      visitors: '2',
      message: ''
    });
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section id="enquiry-form" className="contact-section">
        <div className="booking-success" role="status">
          <i className="fa-solid fa-circle-check"></i>
          <h3>Demo Trip Enquiry Prepared</h3>
          <p>
            Thank you, <strong>{formData.name}</strong>. Your travel enquiry for{' '}
            <strong>{formData.destination}</strong> on <strong>{formData.date}</strong> for{' '}
            <strong>{formData.visitors}</strong> traveler(s) has been validated locally.
          </p>
          <div className="enquiry-summary-card">
            <div><span>Contact Email:</span> <strong>{formData.email}</strong></div>
            <div><span>Phone:</span> <strong>{formData.phone}</strong></div>
            {formData.message.trim() && (
              <div><span>Notes:</span> <strong>{formData.message}</strong></div>
            )}
          </div>
          <p className="demo-form-notice">
            <i className="fa-solid fa-circle-info"></i> Note: This is a frontend demo enquiry form—no backend booking, payment, or confirmation email has been sent.
          </p>
          <button type="button" className="btn-primary" onClick={handleReset}>
            <i className="fa-solid fa-plus"></i> Create Another Enquiry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="enquiry-form" className="contact-section">
      <span className="section-eyebrow">TRIP REQUEST</span>
      <h3><i className="fa-solid fa-paper-plane"></i> Punjab Travel Enquiry Form</h3>
      <p>
        Share your travel preferences for any destination in Punjab.
      </p>

      <div className="demo-form-banner">
        <i className="fa-solid fa-circle-info"></i>
        <span>
          <strong>Demo Enquiry Form:</strong> Aurevia currently runs purely in your browser with no live booking backend. Submitting validates and previews your request without creating an actual reservation.
        </span>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="enquiry-name">Full Name *</label>
            <input
              id="enquiry-name"
              type="text"
              name="name"
              placeholder="Your Full Name"
              value={formData.name}
              onChange={handleChange}
              className={`form-control ${errors.name ? 'input-error' : ''}`}
            />
            {errors.name && (
              <span className="field-error">
                <i className="fa-solid fa-circle-exclamation"></i> {errors.name}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="enquiry-email">Email Address *</label>
            <input
              id="enquiry-email"
              type="email"
              name="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              className={`form-control ${errors.email ? 'input-error' : ''}`}
            />
            {errors.email && (
              <span className="field-error">
                <i className="fa-solid fa-circle-exclamation"></i> {errors.email}
              </span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="enquiry-phone">Phone Number (10 digits) *</label>
            <input
              id="enquiry-phone"
              type="tel"
              name="phone"
              placeholder="e.g. 9876543210"
              value={formData.phone}
              onChange={handleChange}
              className={`form-control ${errors.phone ? 'input-error' : ''}`}
            />
            {errors.phone && (
              <span className="field-error">
                <i className="fa-solid fa-circle-exclamation"></i> {errors.phone}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="enquiry-destination">Destination *</label>
            <select
              id="enquiry-destination"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              className={`form-control ${errors.destination ? 'input-error' : ''}`}
            >
              <option value="Multi-City Punjab Tour">Multi-City Punjab Tour</option>
              {citiesData.map((city) => (
                <option key={city.slug} value={city.name}>
                  {city.name} ({city.region})
                </option>
              ))}
            </select>
            {errors.destination && (
              <span className="field-error">
                <i className="fa-solid fa-circle-exclamation"></i> {errors.destination}
              </span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="enquiry-date">Preferred Travel Date *</label>
            <input
              id="enquiry-date"
              type="date"
              name="date"
              min={todayIso}
              value={formData.date}
              onChange={handleChange}
              className={`form-control ${errors.date ? 'input-error' : ''}`}
            />
            {errors.date && (
              <span className="field-error">
                <i className="fa-solid fa-circle-exclamation"></i> {errors.date}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="enquiry-visitors">Number of Travelers *</label>
            <input
              id="enquiry-visitors"
              type="number"
              name="visitors"
              min="1"
              max="30"
              value={formData.visitors}
              onChange={handleChange}
              className={`form-control ${errors.visitors ? 'input-error' : ''}`}
            />
            {errors.visitors && (
              <span className="field-error">
                <i className="fa-solid fa-circle-exclamation"></i> {errors.visitors}
              </span>
            )}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-message">Additional Message (Optional)</label>
          <textarea
            id="enquiry-message"
            name="message"
            placeholder="Preferred pace, heritage sites, food interests, or accessibility notes..."
            value={formData.message}
            onChange={handleChange}
            rows="3"
            className="form-control"
          ></textarea>
        </div>

        <button type="submit" className="btn-primary">
          <i className="fa-solid fa-paper-plane"></i> Submit Demo Enquiry
        </button>
      </form>
    </section>
  );
};
