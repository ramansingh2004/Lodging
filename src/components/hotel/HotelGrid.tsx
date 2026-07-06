'use client';

import { Hotel } from '@/src/types/hotel';
import { HotelCard } from './HotelCard';

interface HotelGridProps {
  hotels: Hotel[];
  isLoading?: boolean;
}

export function HotelGrid({ hotels, isLoading = false }: HotelGridProps) {
  if (!isLoading && hotels.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="font-serif text-2xl text-navy mb-2">No hotels found</h3>
        <p className="text-navy/60">
          Try adjusting your filters or search criteria
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {hotels.map((hotel, index) => (
        <HotelCard key={hotel.id} hotel={hotel} index={index} />
      ))}
    </div>
  );
}