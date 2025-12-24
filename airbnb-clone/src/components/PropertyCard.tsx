import React from 'react';
import type { Property } from '../types';
import '../styles/PropertyCard.css';

interface PropertyCardProps {
  property: Property;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onEdit, onDelete }) => {
  return (
    <div className="property-card" data-testid="property-card">
      <div className="property-image">
        <img src={property.imageUrl} alt={property.title} />
        {property.isSuperhost && (
          <span className="superhost-badge">Superhost</span>
        )}
      </div>
      <div className="property-details">
        <div className="property-header">
          <h3 className="property-title">{property.title}</h3>
          <div className="property-rating">
            <span className="star">★</span>
            <span className="rating-value">{property.rating.toFixed(1)}</span>
            <span className="reviews-count">({property.reviews})</span>
          </div>
        </div>
        <p className="property-location">{property.location}</p>
        <div className="property-specs">
          <span>{property.guests} guests</span>
          <span className="separator">·</span>
          <span>{property.bedrooms} bedrooms</span>
          <span className="separator">·</span>
          <span>{property.bathrooms} bathrooms</span>
        </div>
        <div className="property-amenities">
          {property.amenities.slice(0, 3).map((amenity, index) => (
            <span key={index} className="amenity-tag">{amenity}</span>
          ))}
        </div>
        <div className="property-footer">
          <div className="property-price">
            <span className="price-amount">${property.price}</span>
            <span className="price-period"> / night</span>
          </div>
          <div className="property-actions">
            {onEdit && (
              <button
                onClick={() => onEdit(property.id)}
                className="action-btn edit-btn"
                data-testid="edit-button"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(property.id)}
                className="action-btn delete-btn"
                data-testid="delete-button"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
