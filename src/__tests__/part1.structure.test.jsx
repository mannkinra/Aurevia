import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import CityCard from '../components/CityCard';
import CityFilters from '../components/CityFilters';
import { citiesData } from '../cities';

describe('Part 1 – Website structure and city discovery', () => {
  test('1. Navbar renders brand, navigation links, and saved favorites badge', () => {
    render(
      <MemoryRouter>
        <Navbar favoritesCount={3} currentUser={null} />
      </MemoryRouter>
    );

    expect(screen.getByText('AUREVIA')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /destinations/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /saved/i })).toHaveTextContent('3');
    expect(screen.getByRole('link', { name: /sign in/i })).toBeInTheDocument();
  });

  test('2. CityCard displays city name, region badge, tagline, and links to city guide', () => {
    const city = citiesData[0]; // Amritsar
    render(
      <MemoryRouter>
        <CityCard city={city} />
      </MemoryRouter>
    );

    expect(screen.getByText(city.name)).toBeInTheDocument();
    expect(screen.getByText(city.region)).toBeInTheDocument();
    expect(screen.getByText(city.tagline)).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', `/places/${city.slug}`);
  });

  test('3. CityFilters filters cities by search query and region button', () => {
    const handleFilterChange = jest.fn();

    render(<CityFilters cities={citiesData} onFilterChange={handleFilterChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'Majha' }));
    const lastRegionCall = handleFilterChange.mock.calls.at(-1);
    expect(lastRegionCall[0].every((c) => c.region === 'Majha')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    const searchInput = screen.getByLabelText(/search punjab destinations/i);
    fireEvent.change(searchInput, { target: { value: 'Patiala' } });

    const lastSearchCall = handleFilterChange.mock.calls.at(-1);
    expect(lastSearchCall[0]).toHaveLength(1);
    expect(lastSearchCall[0][0].name).toBe('Patiala');
  });
});
