'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import {
  Star,
  MapPin,
  Phone,
  Mail,
  Check,
  ChevronRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useHotel, useRelatedHotels } from '@/src/hooks/useHotels';
import { HotelGallery } from '@/src/components/hotel/HotelGallery';
import { HotelCard } from '@/src/components/hotel/HotelCard';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function HotelDetailsPage({ params }: PageProps) {
  const { id } = use(params);
  const [bookingStep, setBookingStep] = useState<'idle' | 'booking' | 'success'>(
    'idle'
  );
  const { data: hotel, isLoading, error } = useHotel(id);
  const { data: relatedHotels = [] } = useRelatedHotels(id);

  const handleBooking = async () => {
    setBookingStep('booking');
    // Simulate booking process
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setBookingStep('success');
    // Reset after 2 seconds
    setTimeout(() => setBookingStep('idle'), 2000);
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-cream section-container section-padding">
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sage animate-spin mx-auto mb-4" />
            <p className="text-navy font-medium">Loading hotel details...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !hotel) {
    return (
      <main className="min-h-screen bg-cream section-container section-padding">
        <div className="flex items-center justify-center py-16">
          <div className="text-center max-w-md">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h1 className="font-serif text-2xl text-navy mb-2">Hotel Not Found</h1>
            <p className="text-navy/60 mb-6">
              {error?.message || 'We could not find the hotel you are looking for.'}
            </p>
            <Link href="/" className="btn-primary inline-block">
              Back to Hotels
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream">
      {/* Breadcrumb */}
      <div className="section-container py-4 text-sm">
        <div className="flex items-center gap-2 text-slate">
          <Link href="/" className="hover:text-navy transition-colors">
            Hotels
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-navy font-medium line-clamp-1">{hotel.name}</span>
        </div>
      </div>

      <section className="section-container section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Gallery and Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <HotelGallery photos={hotel.photos} hotelName={hotel.name} />

            {/* Basic Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-4">
                  <span className="text-xs font-semibold text-sage uppercase tracking-wide">
                    {hotel.category}
                  </span>
                </div>
                <h1 className="font-serif text-4xl text-navy mb-4">{hotel.name}</h1>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                  {/* Location */}
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-sage flex-shrink-0" />
                    <span className="text-navy">{hotel.location}</span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(hotel.rating)
                              ? 'fill-gold text-gold'
                              : 'text-warmGray'
                          }`}
                        />
                      ))}
                    </div>
                    <div>
                      <span className="font-semibold text-navy">{hotel.rating}</span>
                      <span className="text-navy/60 text-sm">
                        ({hotel.reviews} reviews)
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-lg text-navy/70 leading-relaxed">
                  {hotel.description}
                </p>
              </motion.div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-navy mb-6">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {hotel.amenities.map((amenity, index) => (
                  <motion.div
                    key={amenity}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center gap-3 p-3 bg-lightGray rounded-xl"
                  >
                    <Check className="w-5 h-5 text-sage flex-shrink-0" />
                    <span className="text-navy font-medium text-sm">{amenity}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
              {/* Price */}
              <div className="mb-6 pb-6 border-b border-warmGray">
                <p className="text-sm text-slate mb-2">Price per night</p>
                <div className="text-4xl font-serif text-navy">
                  ₹{hotel.price}
                  <span className="text-lg font-sans text-slate">/night</span>
                </div>
              </div>

              {/* Booking Button */}
              <motion.button
                onClick={handleBooking}
                disabled={bookingStep !== 'idle'}
                whileHover={{ scale: bookingStep === 'idle' ? 1.02 : 1 }}
                whileTap={{ scale: bookingStep === 'idle' ? 0.98 : 1 }}
                className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300 mb-3 ${
                  bookingStep === 'success'
                    ? 'bg-green-50 text-green-700 border-2 border-green-200'
                    : bookingStep === 'booking'
                      ? 'bg-sage/70 text-cream'
                      : 'btn-primary'
                }`}
              >
                {bookingStep === 'booking' && (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Booking...
                  </>
                )}
                {bookingStep === 'success' && (
                  <>
                    <Check className="w-5 h-5" />
                    Booking Confirmed!
                  </>
                )}
                {bookingStep === 'idle' && 'Book Now'}
              </motion.button>

              <button className="btn-secondary w-full mb-6">
                Message Hotel
              </button>

              {/* Contact Info */}
              <div className="space-y-3 py-6 border-y border-warmGray">
                <p className="text-xs uppercase text-slate font-semibold tracking-wide">
                  Contact Information
                </p>
                <div className="flex items-center gap-3 text-sm text-navy">
                  <Phone className="w-4 h-4 text-sage flex-shrink-0" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-navy">
                  <Mail className="w-4 h-4 text-sage flex-shrink-0" />
                  <span>info@hotel.com</span>
                </div>
              </div>

              {/* Features */}
              <div className="mt-6 space-y-2 text-sm text-navy/70">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage flex-shrink-0" />
                  Free cancellation
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage flex-shrink-0" />
                  24/7 customer support
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage flex-shrink-0" />
                  Best price guaranteed
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Hotels */}
      {relatedHotels.length > 0 && (
        <section className="bg-white border-t border-warmGray/40">
          <div className="section-container section-padding">
            <h2 className="font-serif text-3xl text-navy mb-8">Similar Hotels</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedHotels.map((relatedHotel, index) => (
                <HotelCard
                  key={relatedHotel.id}
                  hotel={relatedHotel}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}