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

  it('handles scrolling in HomeNav (desktop) and HomeNavMobile without errors', () => {
    const { container, unmount } = render(<App />);
    const sectContainer = container.querySelector('#sectContainer');
    expect(sectContainer).toBeTruthy();

    // Scroll to About Me section (triggers Fade in and Collapse transitions)
    Object.defineProperty(sectContainer, 'scrollTop', { writable: true, value: 900 });
    fireEvent.scroll(sectContainer);

    // Scroll to Projects section (triggers Collapse in={true})
    Object.defineProperty(sectContainer, 'scrollTop', { writable: true, value: 1700 });
    fireEvent.scroll(sectContainer);
    unmount();

    // Test mobile layout + HomeNavMobile scroll
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 500 });
    const mobileRender = render(<App />);
    const mobileContainer = mobileRender.container.querySelector('#sectContainer');
    Object.defineProperty(mobileContainer, 'scrollTop', { writable: true, value: 900 });
    fireEvent.scroll(mobileContainer);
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
