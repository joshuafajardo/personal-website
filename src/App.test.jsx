import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

const mockSocket = {
  on: vi.fn(),
  off: vi.fn(),
  emit: vi.fn(),
  disconnect: vi.fn(),
};

vi.mock('socket.io-client', () => ({
  io: vi.fn(() => mockSocket),
}));

import { io } from 'socket.io-client';

describe('Personal Website App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.history.pushState({}, '', '/');
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1280,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 800,
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('renders the Home page hero, sections, and photo galleries on "/"', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Joshua Fajardo', level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /UC Berkeley EECS \| Photography/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Hi, I'm Josh/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Prosthetic Simulator' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Heal-Bot' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'RSA-Protected Chat Client' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'My Very Own Website' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Berkeley, CA' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Los Angeles, CA' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contact Me' })).toBeInTheDocument();

    const berkeleyImgs = screen.getAllByAltText(/Berkeley, CA photo/i);
    const laImgs = screen.getAllByAltText(/Los Angeles, CA photo/i);
    expect(berkeleyImgs).toHaveLength(8);
    expect(laImgs).toHaveLength(3);
  });

  it('opens and closes the photo lightbox when clicking a gallery photo', async () => {
    render(<App />);

    const firstBerkeleyPhoto = screen.getByAltText('Berkeley, CA photo 1');
    fireEvent.click(firstBerkeleyPhoto);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    const closeButton = screen.getByRole('button', { name: /close/i });
    fireEvent.click(closeButton);
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('handles scrolling in HomeNav (desktop) and HomeNavMobile without overlapping sub-lists', () => {
    const { container, unmount } = render(<App />);
    const sectContainer = container.querySelector('#sectContainer');
    expect(sectContainer).toBeTruthy();

    const scrollToY = (y) => {
      Object.defineProperty(sectContainer, 'scrollTop', { writable: true, configurable: true, value: y });
      fireEvent.scroll(sectContainer);
    };

    // Initial (Home): no sub-lists visible
    expect(screen.queryByText(/- My Very Own Website/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/- Berkeley, CA/i)).not.toBeInTheDocument();

    // Scroll to About Me (vh = 800 -> index 1)
    scrollToY(800);
    expect(container.querySelector('.Current')).toHaveTextContent('About Me');
    expect(screen.queryByText(/- My Very Own Website/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/- Berkeley, CA/i)).not.toBeInTheDocument();

    // Scroll to Projects (index 2..5)
    scrollToY(1600);
    expect(container.querySelector('.Current')).toHaveTextContent('Projects');
    expect(screen.getByText(/- Prosthetic Simulator/i)).toBeInTheDocument();
    expect(screen.getByText(/- My Very Own Website/i)).toBeInTheDocument();
    expect(screen.queryByText(/- Berkeley, CA/i)).not.toBeInTheDocument();

    // Scroll to Photography (index 6..7)
    scrollToY(4800);
    expect(container.querySelector('.Current')).toHaveTextContent('Photography');
    expect(screen.queryByText(/- My Very Own Website/i)).not.toBeInTheDocument();
    expect(screen.getByText(/- Berkeley, CA/i)).toBeInTheDocument();
    expect(screen.getByText(/- Los Angeles, CA/i)).toBeInTheDocument();

    // Scroll to Contact Me (index 8, including slight subpixel/boundary offset and overscroll)
    scrollToY(6399);
    expect(container.querySelector('.Current')).toHaveTextContent('Contact Me');
    expect(screen.queryByText(/- Prosthetic Simulator/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/- My Very Own Website/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/- Berkeley, CA/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/- Los Angeles, CA/i)).not.toBeInTheDocument();

    scrollToY(6400);
    expect(container.querySelector('.Current')).toHaveTextContent('Contact Me');
    expect(screen.queryByText(/- My Very Own Website/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/- Berkeley, CA/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/- Los Angeles, CA/i)).not.toBeInTheDocument();

    scrollToY(7200);
    expect(container.querySelector('.Current')).toHaveTextContent('Contact Me');
    expect(screen.queryByText(/- Berkeley, CA/i)).not.toBeInTheDocument();
    unmount();

    // Test mobile layout + HomeNavMobile scroll
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 500 });
    const mobileRender = render(<App />);
    const mobileContainer = mobileRender.container.querySelector('#sectContainer');
    Object.defineProperty(mobileContainer, 'scrollTop', { writable: true, configurable: true, value: 6400 });
    fireEvent.scroll(mobileContainer);
    expect(screen.getByRole('heading', { name: 'Contact Me', level: 2 })).toBeInTheDocument();
  });

  it('renders the Prosthetic Simulator page on "/prosthetic-simulator"', () => {
    window.history.pushState({}, '', '/prosthetic-simulator');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Prosthetic Simulator' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Haptic Feedback/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Problem Statement' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Architecture' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Joshua Fajardo' })).toBeInTheDocument();
  });

  it('renders AtomicBot and Chessboard cleanly on "/chess-bot" with mocked socket.io-client', () => {
    window.history.pushState({}, '', '/chess-bot');
    const { container, unmount } = render(<App />);

    expect(screen.getByRole('heading', { name: 'AtomicBot!' })).toBeInTheDocument();
    expect(screen.getByText(/A bot that will play atomic chess with you/i)).toBeInTheDocument();
    expect(screen.getByText(/Noah Adhikari, Joshua Fajardo/i)).toBeInTheDocument();

    expect(io).toHaveBeenCalledWith('https://atomic-chess-bot.herokuapp.com', {
      transports: ['websocket'],
      upgrade: false,
    });

    // Verify react-chessboard rendered the 64 squares and starting pieces
    const squares = container.querySelectorAll('[data-square]');
    expect(squares.length).toBe(64);

    unmount();
    expect(mockSocket.off).toHaveBeenCalled();
    expect(mockSocket.disconnect).toHaveBeenCalled();
    expect(mockSocket.emit).not.toHaveBeenCalledWith('disconnect');
  });

  it('renders NoMatch 404 page for unknown routes', () => {
    window.history.pushState({}, '', '/unknown-route');
    render(<App />);

    expect(screen.getByRole('heading', { name: '404: Page Not Found' })).toBeInTheDocument();
  });
});
