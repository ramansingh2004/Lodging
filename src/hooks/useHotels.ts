'use client';

import { useQuery } from '@tanstack/react-query';
import { Hotel, HotelListParams } from '@/src/types/hotel';
import { hotelService } from '@/src/services/hotel.service';

export const useHotels = (params?: HotelListParams) => {
  return useQuery<Hotel[], Error>({
    queryKey: ['hotels', params],
    queryFn: () => hotelService.getHotels(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useHotel = (id: string) => {
  return useQuery<Hotel | null, Error>({
    queryKey: ['hotel', id],
    queryFn: () => hotelService.getHotelById(id),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
};

export const useRelatedHotels = (hotelId: string, limit?: number) => {
  return useQuery<Hotel[], Error>({
    queryKey: ['relatedHotels', hotelId, limit],
    queryFn: () => hotelService.getRelatedHotels(hotelId, limit),
    staleTime: 10 * 60 * 1000,
  });
};

export const useLocations = () => {
  return useQuery<string[], Error>({
    queryKey: ['locations'],
    queryFn: () => hotelService.getLocations(),
    staleTime: 60 * 60 * 1000, // 1 hour
  });
};