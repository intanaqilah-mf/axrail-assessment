export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  amenities: string[];
  hostName: string;
  hostImageUrl: string;
  isSuperhost: boolean;
}

export interface HostStats {
  totalListings: number;
  totalReviews: number;
  averageRating: number;
  yearsHosting: number;
}

export interface FilterOptions {
  priceRange: [number, number];
  bedrooms: number | null;
  bathrooms: number | null;
  guests: number | null;
  propertyType: string[];
  amenities: string[];
}
