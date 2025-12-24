import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import HostDashboard from './HostDashboard';
import type { Property, HostStats } from '../types';

const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Loft',
    location: 'New York, NY',
    price: 150,
    rating: 4.8,
    reviews: 124,
    imageUrl: 'https://example.com/image1.jpg',
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    amenities: ['WiFi', 'Kitchen', 'Parking'],
    hostName: 'John Doe',
    hostImageUrl: 'https://example.com/host1.jpg',
    isSuperhost: true,
  },
  {
    id: '2',
    title: 'Beach House',
    location: 'Miami, FL',
    price: 220,
    rating: 4.9,
    reviews: 89,
    imageUrl: 'https://example.com/image2.jpg',
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    amenities: ['Pool', 'Beach Access', 'WiFi'],
    hostName: 'Sarah Smith',
    hostImageUrl: 'https://example.com/host2.jpg',
    isSuperhost: true,
  },
];

const mockHostStats: HostStats = {
  totalListings: 2,
  totalReviews: 213,
  averageRating: 4.85,
  yearsHosting: 3,
};

describe('HostDashboard Component', () => {
  it('renders welcome message', () => {
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
      />
    );

    expect(screen.getByText('Welcome back!')).toBeInTheDocument();
  });

  it('displays host statistics correctly', () => {
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
      />
    );

    const statsSection = screen.getByText('Total Listings').closest('.stats-section');
    expect(statsSection).toBeInTheDocument();

    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Total Listings')).toBeInTheDocument();
    expect(screen.getByText('213')).toBeInTheDocument();
    expect(screen.getByText('Total Reviews')).toBeInTheDocument();
    expect(screen.getByText('Average Rating')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Years Hosting')).toBeInTheDocument();

    if (statsSection) {
      expect(statsSection.textContent).toContain('4.8');
    }
  });

  it('renders all properties', () => {
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
      />
    );

    expect(screen.getByText('Modern Loft')).toBeInTheDocument();
    expect(screen.getByText('Beach House')).toBeInTheDocument();
  });

  it('calls onAddProperty when add property button is clicked', () => {
    const onAddProperty = vi.fn();
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
        onAddProperty={onAddProperty}
      />
    );

    const addButton = screen.getByTestId('add-property-btn');
    fireEvent.click(addButton);

    expect(onAddProperty).toHaveBeenCalled();
  });

  it('displays empty state when no properties', () => {
    render(
      <HostDashboard
        properties={[]}
        hostStats={{ ...mockHostStats, totalListings: 0 }}
      />
    );

    expect(screen.getByText('No properties yet')).toBeInTheDocument();
    expect(screen.getByText('Start hosting by listing your first property')).toBeInTheDocument();
  });

  it('toggles between grid and list view', () => {
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
      />
    );

    const gridViewButton = screen.getByLabelText('Grid view');
    const listViewButton = screen.getByLabelText('List view');

    expect(gridViewButton.className).toContain('active');
    expect(listViewButton.className).not.toContain('active');

    fireEvent.click(listViewButton);

    expect(listViewButton.className).toContain('active');
  });

  it('displays filter tabs with property count', () => {
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
      />
    );

    expect(screen.getByText('All Properties (2)')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('Inactive')).toBeInTheDocument();
  });

  it('changes filter when filter tab is clicked', () => {
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
      />
    );

    const allTab = screen.getByText('All Properties (2)');
    const activeTab = screen.getByText('Active');

    expect(allTab.className).toContain('active');
    expect(activeTab.className).not.toContain('active');

    fireEvent.click(activeTab);

    expect(activeTab.className).toContain('active');
  });

  it('passes onEditProperty to PropertyCards', () => {
    const onEditProperty = vi.fn();
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
        onEditProperty={onEditProperty}
      />
    );

    const editButtons = screen.getAllByTestId('edit-button');
    fireEvent.click(editButtons[0]);

    expect(onEditProperty).toHaveBeenCalledWith('1');
  });

  it('passes onDeleteProperty to PropertyCards', () => {
    const onDeleteProperty = vi.fn();
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
        onDeleteProperty={onDeleteProperty}
      />
    );

    const deleteButtons = screen.getAllByTestId('delete-button');
    fireEvent.click(deleteButtons[0]);

    expect(onDeleteProperty).toHaveBeenCalledWith('1');
  });
});
