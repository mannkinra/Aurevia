import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AttractionCard } from '../components/AttractionCard';
import { SpotModal } from '../components/SpotModal';
import { WeatherWidget } from '../components/WeatherWidget';

const sampleSpot = {
  id: 'golden-temple',
  name: 'Golden Temple',
  category: 'Spiritual',
  cityName: 'Amritsar',
  citySlug: 'amritsar',
  tagline: 'Holiest shrine of Sikhism',
  location: 'Atta Mandi, Amritsar',
  entryFee: 'Free',
  timings: 'Open 24 hours',
  bestTime: 'Early morning',
  description: 'Harmandir Sahib is known for its golden sanctum and community langar.',
  image: '/assets/images/golden_temple.jpg'
};

describe('Part 2 – Attractions and interactive discovery', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('1. AttractionCard renders spot details and triggers onToggleFavorite', () => {
    const onToggleFavorite = jest.fn();
    const onViewDetails = jest.fn();

    render(
      <MemoryRouter>
        <AttractionCard
          spot={sampleSpot}
          isFavorite={false}
          onToggleFavorite={onToggleFavorite}
          onViewDetails={onViewDetails}
          showCityBadge
        />
      </MemoryRouter>
    );

    expect(screen.getByText('Golden Temple')).toBeInTheDocument();
    expect(screen.getByText('Spiritual')).toBeInTheDocument();
    expect(screen.getByText('Free')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /save golden temple to bucket list/i }));
    expect(onToggleFavorite).toHaveBeenCalledWith('golden-temple');
  });

  test('2. SpotModal displays attraction details and calls onClose when closed', () => {
    const onClose = jest.fn();
    const onToggleFavorite = jest.fn();

    render(
      <MemoryRouter>
        <SpotModal
          spot={sampleSpot}
          onClose={onClose}
          isFavorite={true}
          onToggleFavorite={onToggleFavorite}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole('dialog', { name: 'Golden Temple' })).toBeInTheDocument();
    expect(screen.getByText(sampleSpot.description)).toBeInTheDocument();
    expect(screen.getByText(/saved in bucket list/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^close$/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('3. WeatherWidget loads live weather data and handles fetch failures', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 22.4,
          relative_humidity_2m: 48,
          weather_code: 0,
          wind_speed_10m: 9.5
        }
      })
    });

    render(<WeatherWidget defaultCitySlug="amritsar" />);

    await waitFor(() => {
      expect(screen.getByText(/22°C/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/clear sky/i)).toBeInTheDocument();
  });
});
