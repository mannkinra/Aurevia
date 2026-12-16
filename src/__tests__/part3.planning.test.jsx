import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { TripPlanner } from '../components/TripPlanner';
import { BookingForm } from '../components/BookingForm';

describe('Part 3 – Trip planning and booking', () => {
  test('1. TripPlanner updates budget and itinerary when changing days and travel style', () => {
    render(
      <MemoryRouter>
        <TripPlanner />
      </MemoryRouter>
    );

    // Default: Amritsar + Patiala (2 cities), 3 days, 2 travelers, Standard style
    // Stay: 2800*3*1=8400, Food: 900*3*2=5400, Local: 650*3*2=3900, Intercity: 950*1*2=1900 => Total: ₹19,600
    expect(screen.getByText('₹19,600')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '5D' }));
    fireEvent.click(screen.getByRole('button', { name: 'Budget' }));

    // Budget 5 days: Stay 1200*5*1=6000, Food 450*5*2=4500, Local 300*5*2=3000, Intercity 450*1*2=900 => Total: ₹14,400
    expect(screen.getByText('₹14,400')).toBeInTheDocument();
  });

  test('2. BookingForm shows validation errors when submitted with missing fields', () => {
    render(<BookingForm />);

    fireEvent.click(screen.getByRole('button', { name: /submit demo enquiry/i }));

    expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your 10-digit phone number/i)).toBeInTheDocument();
    expect(screen.getByText(/please select your preferred travel date/i)).toBeInTheDocument();
  });

  test('3. BookingForm submits valid details and displays confirmation message', () => {
    render(<BookingForm />);

    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: 'Simran Kaur' }
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'simran@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: '9876543210' }
    });
    fireEvent.change(screen.getByLabelText(/preferred travel date/i), {
      target: { value: tomorrow }
    });

    fireEvent.click(screen.getByRole('button', { name: /submit demo enquiry/i }));

    expect(screen.getByRole('status')).toHaveTextContent(/demo trip enquiry prepared/i);
    expect(screen.getByRole('status')).toHaveTextContent('Simran Kaur');
  });
});
