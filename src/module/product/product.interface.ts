/* eslint-disable prettier/prettier */

import { Document } from 'mongoose';
interface IReviewRatings {
  Cleanliness: number;
  Accuracy: number;
  'Check-in': number;
  Communication: number;
  Location: number;
  Value: number;
}

interface IProductDescription {
  aboutPlace: string;
  roomFacilities: string;
  other: string;
}
interface DateRange {
  startDate: Date; // ISO date string (YYYY-MM-DD)
  endDate: Date; // ISO date string (YYYY-MM-DD)
  id?: string; // Optional unique identifier
}

export interface IProduct extends Document {
  title: string;
  location: string;
  price: number;
  rating: number;
  category: string;
  images: string[];
  reviews: IReviewRatings;
  hostId: string;
  summary: string;
  description: IProductDescription;
  availableDates: DateRange[];
  offers: string[];
  houseRules: string[];
  safetyPolicy: string[];
  cancellationPolicy: string;
  maxGuest: string;
  isFeatured: boolean;
}
