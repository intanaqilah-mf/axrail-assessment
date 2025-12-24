import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from './Header';

describe('Header Component', () => {
  it('renders the Airbnb logo', () => {
    render(<Header />);
    const logo = screen.getByRole('banner').querySelector('svg');
    expect(logo).toBeTruthy();
  });

  it('displays navigation links', () => {
    render(<Header />);
    expect(screen.getByText('Today')).toBeInTheDocument();
    expect(screen.getByText('Inbox')).toBeInTheDocument();
    expect(screen.getByText('Calendar')).toBeInTheDocument();
    expect(screen.getByText('Insights')).toBeInTheDocument();
    expect(screen.getByText('Menu')).toBeInTheDocument();
  });

  it('displays user name when provided', () => {
    render(<Header userName="John Doe" />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('displays default user name when not provided', () => {
    render(<Header />);
    expect(screen.getByText('Guest')).toBeInTheDocument();
  });

  it('displays user avatar with first letter of name', () => {
    render(<Header userName="Alice" />);
    const avatar = screen.getByText('A');
    expect(avatar).toBeInTheDocument();
    expect(avatar.className).toContain('user-avatar');
  });

  it('renders user button', () => {
    render(<Header userName="Test User" />);
    const userButton = screen.getByRole('button');
    expect(userButton).toBeInTheDocument();
  });
});
