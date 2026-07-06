export interface Hotel {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  description: string;
  thumbnail: string;
  photos: string[];
  amenities: string[];
  reviews: number;
  category: 'luxury' | 'standard' | 'budget';
}

export interface HotelListParams {
  search?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'name';
}