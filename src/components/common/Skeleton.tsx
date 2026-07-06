'use client';

export function HotelCardSkeleton() {
  return (
    <div className="card-base overflow-hidden">
      {/* Image Skeleton */}
      <div className="h-64 sm:h-56 bg-warmGray animate-shimmer" />

      {/* Content Skeleton */}
      <div className="p-5 sm:p-6 space-y-4">
        {/* Title skeleton */}
        <div>
          <div className="h-6 bg-warmGray rounded-lg animate-shimmer mb-2" />
          <div className="h-4 bg-warmGray rounded-lg animate-shimmer w-3/4" />
        </div>

        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-4 bg-warmGray rounded-lg animate-shimmer" />
          <div className="h-4 bg-warmGray rounded-lg animate-shimmer w-5/6" />
        </div>

        {/* Footer skeleton */}
        <div className="pt-4 border-t border-warmGray flex justify-between">
          <div className="h-5 bg-warmGray rounded-lg animate-shimmer w-20" />
          <div className="h-5 bg-warmGray rounded-lg animate-shimmer w-16" />
        </div>
      </div>
    </div>
  );
}

export function HotelGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {[...Array(6)].map((_, i) => (
        <HotelCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function SearchBarSkeleton() {
  return (
    <div className="h-12 bg-warmGray rounded-xl animate-shimmer w-full sm:w-96" />
  );
}