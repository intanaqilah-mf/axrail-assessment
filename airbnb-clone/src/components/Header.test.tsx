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

  // Negative Test Cases
  it('handles empty string username', () => {
    render(<Header userName="" />);
    expect(screen.getByText('Guest')).toBeInTheDocument();
  });

  it('handles null username gracefully', () => {
    render(<Header userName={null as any} />);
    expect(screen.getByText('Guest')).toBeInTheDocument();
  });

  it('handles undefined userName prop', () => {
    render(<Header userName={undefined} />);
    expect(screen.getByText('Guest')).toBeInTheDocument();
  });

  // Boundary Test Cases
  it('handles very long username', () => {
    const longName = 'A'.repeat(100);
    render(<Header userName={longName} />);
    expect(screen.getByText(longName)).toBeInTheDocument();
  });

  it('handles single character username', () => {
    render(<Header userName="X" />);
    const elements = screen.getAllByText('X');
    expect(elements.length).toBeGreaterThanOrEqual(2); // username and avatar
    const avatar = elements.find(el => el.className.includes('user-avatar'));
    expect(avatar).toBeTruthy();
  });

  it('handles username with special characters', () => {
    render(<Header userName="User@123!#$" />);
    expect(screen.getByText('User@123!#$')).toBeInTheDocument();
  });

  // Exception Test Cases
  it('handles username with only whitespace', () => {
    render(<Header userName="   " />);
    expect(screen.getByText('Guest')).toBeInTheDocument();
  });

  it('handles numeric username', () => {
    render(<Header userName={12345 as any} />);
    const displayedName = screen.getByText(/12345|Guest/);
    expect(displayedName).toBeInTheDocument();
  });

  it('handles object as username prop', () => {
    render(<Header userName={{ name: 'Test' } as any} />);
    const result = screen.queryByText('Guest') || screen.queryByText('[object Object]');
    expect(result).toBeInTheDocument();
  });
});
