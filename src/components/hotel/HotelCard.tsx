'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin, IndianRupee } from 'lucide-react';
import { Hotel } from '@/src/types/hotel';
import { motion } from 'framer-motion';

interface HotelCardProps {
  hotel: Hotel;
  index?: number;
}

export function HotelCard({ hotel, index = 0 }: HotelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/hotels/${hotel.id}`}>
        <div className="card-base overflow-hidden group cursor-pointer h-full flex flex-col">
          {/* Image Container */}
          <div className="relative h-64 sm:h-56 overflow-hidden bg-lightGray">
            <Image
              src={hotel.thumbnail}
              alt={hotel.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index < 3}
            />
            {/* Category Badge */}
            <div className="absolute top-4 right-4">
              <span className="inline-block px-3 py-1 bg-sage text-cream text-xs font-semibold rounded-full capitalize">
                {hotel.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-5 sm:p-6 flex flex-col">
            {/* Header */}
            <div className="mb-3">
              <h3 className="font-serif text-lg sm:text-xl text-navy font-normal mb-2 line-clamp-2 group-hover:text-sage transition-colors">
                {hotel.name}
              </h3>
              <div className="flex items-center gap-1 text-sm text-slate mb-3">
                <MapPin className="w-4 h-4 text-sage flex-shrink-0" />
                <span className="line-clamp-1">{hotel.location}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-navy/60 line-clamp-2 mb-4 flex-grow">
              {hotel.description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-warmGray">
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(hotel.rating)
                          ? 'fill-gold text-gold'
                          : 'text-warmGray'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-navy">
                  {hotel.rating}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-1">
                <IndianRupee className="w-5 h-5 text-sage flex-shrink-0" />
                <span className="text-lg font-semibold text-navy">
                  {hotel.price}
                </span>
                <span className="text-xs text-slate">/night</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}