import React, { useState } from 'react';
import type { Property, HostStats } from '../types';
import PropertyCard from './PropertyCard';
import '../styles/HostDashboard.css';

interface HostDashboardProps {
  properties: Property[];
  hostStats: HostStats;
  onAddProperty?: () => void;
  onEditProperty?: (id: string) => void;
  onDeleteProperty?: (id: string) => void;
}

const HostDashboard: React.FC<HostDashboardProps> = ({
  properties,
  hostStats,
  onAddProperty,
  onEditProperty,
  onDeleteProperty,
}) => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');

  return (
    <div className="host-dashboard" data-testid="host-dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back!</h1>
          <p>Manage your properties and track your hosting performance</p>
        </div>
        <button className="btn-primary" onClick={onAddProperty} data-testid="add-property-btn">
          + List your space
        </button>
      </div>

      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-value">{hostStats.totalListings}</div>
          <div className="stat-label">Total Listings</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{hostStats.totalReviews}</div>
          <div className="stat-label">Total Reviews</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{hostStats.averageRating.toFixed(1)}</div>
          <div className="stat-label">Average Rating</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{hostStats.yearsHosting}</div>
          <div className="stat-label">Years Hosting</div>
        </div>
      </div>

      <div className="properties-section">
        <div className="section-controls">
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Properties ({properties.length})
            </button>
            <button
              className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              className={`filter-tab ${filter === 'inactive' ? 'active' : ''}`}
              onClick={() => setFilter('inactive')}
            >
              Inactive
            </button>
          </div>
          <div className="view-toggles">
            <button
              className={`view-toggle ${view === 'grid' ? 'active' : ''}`}
              onClick={() => setView('grid')}
              aria-label="Grid view"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <rect x="2" y="2" width="7" height="7" rx="1"/>
                <rect x="11" y="2" width="7" height="7" rx="1"/>
                <rect x="2" y="11" width="7" height="7" rx="1"/>
                <rect x="11" y="11" width="7" height="7" rx="1"/>
              </svg>
            </button>
            <button
              className={`view-toggle ${view === 'list' ? 'active' : ''}`}
              onClick={() => setView('list')}
              aria-label="List view"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <rect x="2" y="3" width="16" height="3" rx="1"/>
                <rect x="2" y="8" width="16" height="3" rx="1"/>
                <rect x="2" y="13" width="16" height="3" rx="1"/>
              </svg>
            </button>
          </div>
        </div>

        <div className={`properties-grid ${view}`}>
          {properties.length === 0 ? (
            <div className="empty-state">
              <h2>No properties yet</h2>
              <p>Start hosting by listing your first property</p>
              <button className="btn-primary" onClick={onAddProperty}>
                List your space
              </button>
            </div>
          ) : (
            properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onEdit={onEditProperty}
                onDelete={onDeleteProperty}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HostDashboard;
