import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import PropertyCard from './PropertyCard';
import type { Property } from '../types';

const mockProperty: Property = {
  id: '1',
  title: 'Test Property',
  location: 'New York, NY',
  price: 150,
  rating: 4.8,
  reviews: 124,
  imageUrl: 'https://example.com/image.jpg',
  bedrooms: 2,
  bathrooms: 1,
  guests: 4,
  amenities: ['WiFi', 'Kitchen', 'Parking'],
  hostName: 'John Doe',
  hostImageUrl: 'https://example.com/host.jpg',
  isSuperhost: true,
};

describe('PropertyCard Component', () => {
  it('renders property card with correct data', () => {
    render(<PropertyCard property={mockProperty} />);

    expect(screen.getByText('Test Property')).toBeInTheDocument();
    expect(screen.getByText('New York, NY')).toBeInTheDocument();
    expect(screen.getByText('$150')).toBeInTheDocument();
    expect(screen.getByText('4.8')).toBeInTheDocument();
    expect(screen.getByText('(124)')).toBeInTheDocument();
  });

  it('displays property specifications', () => {
    render(<PropertyCard property={mockProperty} />);

    expect(screen.getByText('4 guests')).toBeInTheDocument();
    expect(screen.getByText('2 bedrooms')).toBeInTheDocument();
    expect(screen.getByText('1 bathrooms')).toBeInTheDocument();
  });

  it('displays amenities', () => {
    render(<PropertyCard property={mockProperty} />);

    expect(screen.getByText('WiFi')).toBeInTheDocument();
    expect(screen.getByText('Kitchen')).toBeInTheDocument();
    expect(screen.getByText('Parking')).toBeInTheDocument();
  });

  it('displays superhost badge when isSuperhost is true', () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText('Superhost')).toBeInTheDocument();
  });

  it('does not display superhost badge when isSuperhost is false', () => {
    const nonSuperhostProperty = { ...mockProperty, isSuperhost: false };
    render(<PropertyCard property={nonSuperhostProperty} />);
    expect(screen.queryByText('Superhost')).not.toBeInTheDocument();
  });

  it('calls onEdit when edit button is clicked', () => {
    const onEdit = vi.fn();
    render(<PropertyCard property={mockProperty} onEdit={onEdit} />);

    const editButton = screen.getByTestId('edit-button');
    fireEvent.click(editButton);

    expect(onEdit).toHaveBeenCalledWith('1');
  });

  it('calls onDelete when delete button is clicked', () => {
    const onDelete = vi.fn();
    render(<PropertyCard property={mockProperty} onDelete={onDelete} />);

    const deleteButton = screen.getByTestId('delete-button');
    fireEvent.click(deleteButton);

    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('does not render edit button when onEdit is not provided', () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.queryByTestId('edit-button')).not.toBeInTheDocument();
  });

  it('does not render delete button when onDelete is not provided', () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.queryByTestId('delete-button')).not.toBeInTheDocument();
  });

  it('renders property image with correct src and alt', () => {
    render(<PropertyCard property={mockProperty} />);
    const image = screen.getByAltText('Test Property') as HTMLImageElement;
    expect(image).toBeInTheDocument();
    expect(image.src).toContain('example.com/image.jpg');
  });

  // Negative Test Cases
  it('handles property with zero price', () => {
    const freeProperty = { ...mockProperty, price: 0 };
    render(<PropertyCard property={freeProperty} />);
    expect(screen.getByText('$0')).toBeInTheDocument();
  });

  it('handles property with zero reviews', () => {
    const noReviewsProperty = { ...mockProperty, reviews: 0 };
    render(<PropertyCard property={noReviewsProperty} />);
    expect(screen.getByText('(0)')).toBeInTheDocument();
  });

  it('handles property with empty amenities array', () => {
    const noAmenitiesProperty = { ...mockProperty, amenities: [] };
    render(<PropertyCard property={noAmenitiesProperty} />);
    expect(screen.queryByText('WiFi')).not.toBeInTheDocument();
  });

  // Boundary Test Cases
  it('handles property with maximum price value', () => {
    const expensiveProperty = { ...mockProperty, price: 999999 };
    render(<PropertyCard property={expensiveProperty} />);
    expect(screen.getByText('$999999')).toBeInTheDocument();
  });

  it('handles property with very long title', () => {
    const longTitleProperty = { ...mockProperty, title: 'A'.repeat(200) };
    render(<PropertyCard property={longTitleProperty} />);
    expect(screen.getByText('A'.repeat(200))).toBeInTheDocument();
  });

  it('handles property with rating at boundary (5.0)', () => {
    const perfectRatingProperty = { ...mockProperty, rating: 5.0 };
    render(<PropertyCard property={perfectRatingProperty} />);
    expect(screen.getByText('5.0')).toBeInTheDocument();
  });

  // Exception Test Cases
  it('handles property with negative price gracefully', () => {
    const negativePriceProperty = { ...mockProperty, price: -100 };
    render(<PropertyCard property={negativePriceProperty} />);
    expect(screen.getByText('$-100')).toBeInTheDocument();
  });

  it('handles property with invalid rating (> 5)', () => {
    const invalidRatingProperty = { ...mockProperty, rating: 6.5 };
    render(<PropertyCard property={invalidRatingProperty} />);
    expect(screen.getByText('6.5')).toBeInTheDocument();
  });

  it('handles property with missing image URL', () => {
    const noImageProperty = { ...mockProperty, imageUrl: '' };
    render(<PropertyCard property={noImageProperty} />);
    const image = screen.getByAltText('Test Property') as HTMLImageElement;
    expect(image).toBeInTheDocument();
  });
});
