import { Hotel, HotelListParams } from '@/src/types/hotel';
import { mockHotels } from '@/src/lib/mockData';

// Simulated API calls - replace with actual API endpoints
export const hotelService = {
  // Fetch all hotels with optional filters
  getHotels: async (params?: HotelListParams): Promise<Hotel[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filtered = [...mockHotels];

    if (params?.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(
        (h) =>
          h.name.toLowerCase().includes(search) ||
          h.description.toLowerCase().includes(search)
      );
    }

    if (params?.location) {
      const location = params.location.toLowerCase();
      filtered = filtered.filter((h) =>
        h.location.toLowerCase().includes(location)
      );
    }

    if (params?.minPrice !== undefined) {
      const minPrice = params.minPrice;
      filtered = filtered.filter((h) => h.price >= minPrice);
    }

    if (params?.maxPrice !== undefined) {
      const maxPrice = params.maxPrice;
      filtered = filtered.filter((h) => h.price <= maxPrice);
    }

    if (params?.minRating !== undefined) {
      const minRating = params.minRating;
      filtered = filtered.filter((h) => h.rating >= minRating);
    }

    // Apply sorting
    if (params?.sortBy) {
      switch (params.sortBy) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'name':
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
      }
    }

    return filtered;
  },

  // Fetch single hotel by ID
  getHotelById: async (id: string): Promise<Hotel | null> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockHotels.find((h) => h.id === id) || null;
  },

  // Get related/similar hotels
  getRelatedHotels: async (hotelId: string, limit: number = 3): Promise<Hotel[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const currentHotel = mockHotels.find((h) => h.id === hotelId);
    if (!currentHotel) return [];

    return mockHotels
      .filter(
        (h) =>
          h.id !== hotelId &&
          (h.category === currentHotel.category ||
            h.location.split(',')[1] === currentHotel.location.split(',')[1])
      )
      .slice(0, limit);
  },

  // Get available locations for filtering
  getLocations: async (): Promise<string[]> => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return Array.from(new Set(mockHotels.map((h) => h.location))).sort();
  },
};