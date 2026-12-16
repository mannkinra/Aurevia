import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LoginPage } from '../components/LoginPage';

describe('Part 4 – User accounts and database', () => {
  test('1. LoginPage calls onSignIn and shows error feedback on failed login', async () => {
    const onSignIn = jest.fn().mockResolvedValue({
      ok: false,
      message: 'Invalid email or password.'
    });

    render(
      <MemoryRouter>
        <LoginPage currentUser={null} onSignIn={onSignIn} onRegister={jest.fn()} onSignOut={jest.fn()} />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'user@aurevia.in' }
    });
    fireEvent.change(screen.getByLabelText(/^password/i), {
      target: { value: 'wrongpass' }
    });
    fireEvent.click(screen.getByRole('button', { name: /^sign in$/i }));

    await waitFor(() => {
      expect(onSignIn).toHaveBeenCalledWith({
        email: 'user@aurevia.in',
        password: 'wrongpass',
        rememberMe: true
      });
    });
    expect(screen.getByText('Invalid email or password.')).toBeInTheDocument();
  });

  test('2. LoginPage switches to Create Account mode and calls onRegister', async () => {
    const onRegister = jest.fn().mockResolvedValue({ ok: true });

    render(
      <MemoryRouter>
        <LoginPage currentUser={null} onSignIn={jest.fn()} onRegister={onRegister} onSignOut={jest.fn()} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('tab', { name: /create account/i }));

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: 'Harpreet Singh' }
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'harpreet@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/new password/i), {
      target: { value: 'StrongPass123!' }
    });
    fireEvent.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(onRegister).toHaveBeenCalledWith({
        fullName: 'Harpreet Singh',
        email: 'harpreet@example.com',
        password: 'StrongPass123!',
        rememberMe: true
      });
    });
  });

  test('3. LoginPage displays signed-in user profile and calls onSignOut', () => {
    const onSignOut = jest.fn();
    const user = { fullName: 'Aarav Gill', email: 'traveler@aurevia.in' };

    render(
      <MemoryRouter>
        <LoginPage
          currentUser={user}
          favoritesCount={4}
          onSignIn={jest.fn()}
          onRegister={jest.fn()}
          onSignOut={onSignOut}
        />
      </MemoryRouter>
    );

    expect(screen.getByText(/welcome back, aarav gill/i)).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /sign out/i }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
