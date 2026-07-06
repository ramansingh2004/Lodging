'use client';

import { useState } from 'react';
import { Hero } from '@/src/components/home/Hero';
import { SearchBar } from '@/src/components/filters/SearchBar';
import { Filters } from '@/src/components/filters/Filters';
import { HotelGrid } from '@/src/components/hotel/HotelGrid';
import { HotelGridSkeleton } from '@/src/components/common/Skeleton';
import { useHotels, useLocations } from '@/src/hooks/useHotels';
import { HotelListParams } from '@/src/types/hotel';

const HOTELS_PER_PAGE = 6;

export default function HomePage() {
  const [filters, setFilters] = useState<HotelListParams>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(HOTELS_PER_PAGE);

  // Combine search query with other filters
  const allFilters: HotelListParams = {
    ...filters,
    search: searchQuery || undefined,
  };

  const { data: hotels = [], isLoading, error } = useHotels(allFilters);
  const { data: locations = [] } = useLocations();
  const visibleHotels = hotels.slice(0, visibleCount);
  const hasMoreHotels = visibleCount < hotels.length;

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setVisibleCount(HOTELS_PER_PAGE);
  };

  const handleFilterChange = (newFilters: HotelListParams) => {
    setFilters(newFilters);
    setVisibleCount(HOTELS_PER_PAGE);
  };

  return (
    <main className="min-h-screen bg-cream">
      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <section className="section-container section-padding">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <Filters
              onFilterChange={handleFilterChange}
              locations={locations}
              isLoading={isLoading}
            />
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search Bar */}
            <div className="mb-8">
              <SearchBar
                onSearch={handleSearch}
                placeholder="Search by hotel name or location..."
              />
            </div>

            {/* Results Info */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-navy">
                Featured Hotels
                {hotels.length > 0 && (
                  <span className="text-sage text-lg"> ({hotels.length})</span>
                )}
              </h2>
            </div>

            {/* Error State */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <p className="text-red-700 font-medium">Error loading hotels</p>
                <p className="text-red-600 text-sm">
                  {error instanceof Error ? error.message : 'Please try again later'}
                </p>
              </div>
            )}

            {/* Loading State */}
            {isLoading ? (
              <HotelGridSkeleton />
            ) : (
              <>
                {/* Hotel Grid */}
                <HotelGrid hotels={visibleHotels} isLoading={isLoading} />

                {hasMoreHotels && (
                  <div className="mt-10 flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((count) => count + HOTELS_PER_PAGE)
                      }
                      className="btn-secondary px-8"
                    >
                      Load More
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}