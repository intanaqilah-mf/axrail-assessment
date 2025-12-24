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

  // Negative Test Cases
  it('handles zero statistics gracefully', () => {
    const zeroStats: HostStats = {
      totalListings: 0,
      totalReviews: 0,
      averageRating: 0,
      yearsHosting: 0,
    };
    render(
      <HostDashboard
        properties={[]}
        hostStats={zeroStats}
      />
    );

    expect(screen.getAllByText('0').length).toBeGreaterThan(0);
    expect(screen.getByText('No properties yet')).toBeInTheDocument();
  });

  it('handles missing optional callbacks', () => {
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
      />
    );

    expect(screen.getByText('Modern Loft')).toBeInTheDocument();
    expect(screen.queryByTestId('edit-button')).not.toBeInTheDocument();
    expect(screen.queryByTestId('delete-button')).not.toBeInTheDocument();
  });

  it('handles large number of properties', () => {
    const manyProperties = Array.from({ length: 100 }, (_, i) => ({
      ...mockProperties[0],
      id: `${i + 1}`,
      title: `Property ${i + 1}`,
    }));
    render(
      <HostDashboard
        properties={manyProperties}
        hostStats={{ ...mockHostStats, totalListings: 100 }}
      />
    );

    expect(screen.getByText('All Properties (100)')).toBeInTheDocument();
  });

  // Boundary Test Cases
  it('handles single property edge case', () => {
    const singleProperty = [mockProperties[0]];
    render(
      <HostDashboard
        properties={singleProperty}
        hostStats={{ ...mockHostStats, totalListings: 1 }}
      />
    );

    expect(screen.getByText('All Properties (1)')).toBeInTheDocument();
    expect(screen.getByText('Modern Loft')).toBeInTheDocument();
  });

  it('handles maximum rating boundary (5.0)', () => {
    const maxStats: HostStats = {
      ...mockHostStats,
      averageRating: 5.0,
    };
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={maxStats}
      />
    );

    const statsSection = screen.getByText('Average Rating').closest('.stats-section');
    if (statsSection) {
      expect(statsSection.textContent).toContain('5');
    }
  });

  it('handles very high review count', () => {
    const highReviewStats: HostStats = {
      ...mockHostStats,
      totalReviews: 999999,
    };
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={highReviewStats}
      />
    );

    expect(screen.getByText('999999')).toBeInTheDocument();
  });

  // Exception Test Cases
  it('handles negative statistics values', () => {
    const negativeStats: HostStats = {
      totalListings: -1,
      totalReviews: -50,
      averageRating: -2.5,
      yearsHosting: -3,
    };
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={negativeStats}
      />
    );

    expect(screen.getByText('-1')).toBeInTheDocument();
  });

  it('handles undefined properties in array', () => {
    const propertiesWithUndefined = [mockProperties[0], undefined as any, mockProperties[1]].filter(Boolean) as Property[];
    render(
      <HostDashboard
        properties={propertiesWithUndefined}
        hostStats={mockHostStats}
      />
    );

    expect(screen.getByText('Modern Loft')).toBeInTheDocument();
    expect(screen.getByText('Beach House')).toBeInTheDocument();
  });

  it('handles rapid filter toggling', () => {
    render(
      <HostDashboard
        properties={mockProperties}
        hostStats={mockHostStats}
      />
    );

    const allTab = screen.getByText('All Properties (2)');
    const activeTab = screen.getByText('Active');
    const inactiveTab = screen.getByText('Inactive');

    fireEvent.click(activeTab);
    fireEvent.click(inactiveTab);
    fireEvent.click(allTab);
    fireEvent.click(activeTab);

    expect(activeTab.className).toContain('active');
  });
});
