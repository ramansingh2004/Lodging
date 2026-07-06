'use client';

import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { HotelListParams } from '@/src/types/hotel';

const MAX_PRICE = 15000;

interface FiltersProps {
  onFilterChange: (filters: HotelListParams) => void;
  locations: string[];
  isLoading?: boolean;
}

export function Filters({ onFilterChange, locations, isLoading = false }: FiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<HotelListParams>({});
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_PRICE]);

  const handleFilterChange = (newFilters: HotelListParams) => {
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleLocationChange = (location: string) => {
    const newFilters = {
      ...filters,
      location: filters.location === location ? undefined : location,
    };
    handleFilterChange(newFilters);
  };

  const handleRatingChange = (rating: number) => {
    const newFilters = {
      ...filters,
      minRating: filters.minRating === rating ? undefined : rating,
    };
    handleFilterChange(newFilters);
  };

  const handlePriceChange = (type: 'min' | 'max', value: number) => {
    const newRange: [number, number] = [...priceRange];
    if (type === 'min') newRange[0] = value;
    else newRange[1] = value;
    setPriceRange(newRange);

    const newFilters = {
      ...filters,
      minPrice: newRange[0] > 0 ? newRange[0] : undefined,
      maxPrice: newRange[1] < MAX_PRICE ? newRange[1] : undefined,
    };
    handleFilterChange(newFilters);
  };

  const handleSortChange = (sortBy: 'price-asc' | 'price-desc' | 'rating') => {
    const newFilters = {
      ...filters,
      sortBy: filters.sortBy === sortBy ? undefined : sortBy,
    };
    handleFilterChange(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
    setPriceRange([0, MAX_PRICE]);
    onFilterChange({});
  };

  const activeFiltersCount =
    Object.values(filters).filter((v) => v !== undefined).length;

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white border border-warmGray rounded-xl"
          disabled={isLoading}
        >
          <span className="font-medium text-navy">
            Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-slate transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Filter Panel */}
      <div
        className={`lg:block fixed lg:relative inset-0 lg:inset-auto z-40 lg:z-auto transition-all duration-300 ${
          isOpen ? 'visible' : 'invisible lg:visible'
        } ${isOpen ? 'bg-black/40 lg:bg-transparent' : ''}`}
        onClick={() => isOpen && setIsOpen(false)}
      >
        <div
          className={`bg-white lg:bg-transparent h-full lg:h-auto overflow-y-auto lg:overflow-visible p-6 lg:p-0 rounded-t-2xl lg:rounded-none absolute lg:relative bottom-0 lg:bottom-auto left-0 lg:left-auto w-full lg:w-auto transition-all duration-300 ${
            isOpen ? 'translate-y-0' : 'translate-y-full lg:translate-y-0'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="lg:sticky lg:top-24 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between lg:hidden mb-4">
              <h3 className="font-serif text-xl text-navy">Filters</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-lightGray rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-navy" />
              </button>
            </div>

            {/* Location Filter */}
            <div className="space-y-3">
              <h4 className="font-semibold text-navy text-sm uppercase tracking-wide">
                Location
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {locations.map((location) => (
                  <label
                    key={location}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={filters.location === location}
                      onChange={() => handleLocationChange(location)}
                      className="w-4 h-4 rounded border-warmGray accent-sage cursor-pointer"
                    />
                    <span className="text-sm text-navy group-hover:text-sage transition-colors">
                      {location}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="space-y-3 pt-4 border-t border-warmGray">
              <h4 className="font-semibold text-navy text-sm uppercase tracking-wide">
                Price Range
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate block mb-2">
                    Minimum: ₹{priceRange[0]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max={MAX_PRICE}
                    value={priceRange[0]}
                    onChange={(e) =>
                      handlePriceChange('min', parseInt(e.target.value))
                    }
                    className="w-full accent-sage"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate block mb-2">
                    Maximum: ₹{priceRange[1]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max={MAX_PRICE}
                    value={priceRange[1]}
                    onChange={(e) =>
                      handlePriceChange('max', parseInt(e.target.value))
                    }
                    className="w-full accent-sage"
                  />
                </div>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="space-y-3 pt-4 border-t border-warmGray">
              <h4 className="font-semibold text-navy text-sm uppercase tracking-wide">
                Rating
              </h4>
              <div className="space-y-2">
                {[5, 4, 3].map((rating) => (
                  <label
                    key={rating}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={filters.minRating === rating}
                      onChange={() => handleRatingChange(rating)}
                      className="w-4 h-4 rounded border-warmGray accent-sage cursor-pointer"
                    />
                    <span className="text-sm text-navy group-hover:text-sage transition-colors">
                      {rating}+ Stars
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sorting */}
            <div className="space-y-3 pt-4 border-t border-warmGray">
              <h4 className="font-semibold text-navy text-sm uppercase tracking-wide">
                Sort By
              </h4>
              <div className="space-y-2">
                {[
                  { value: 'price-asc' as const, label: 'Price: Low to High' },
                  { value: 'price-desc' as const, label: 'Price: High to Low' },
                  { value: 'rating' as const, label: 'Highest Rating' },
                ].map(({ value, label }) => (
                  <label
                    key={value}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="radio"
                      name="sort"
                      checked={filters.sortBy === value}
                      onChange={() => handleSortChange(value)}
                      className="w-4 h-4 accent-sage cursor-pointer"
                    />
                    <span className="text-sm text-navy group-hover:text-sage transition-colors">
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="w-full pt-4 border-t border-warmGray text-navy hover:text-sage font-medium transition-colors"
              >
                Clear All Filters
              </button>
            )}

            {/* Apply Button (Mobile) */}
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden w-full btn-primary mt-6"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}