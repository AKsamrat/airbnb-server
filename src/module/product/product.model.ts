/* eslint-disable prettier/prettier */
import mongoose, { Schema } from 'mongoose';
import { IProduct } from './product.interface';
const ProductSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    rating: { type: Number, required: true },
    category: { type: String, required: true },
    images: { type: [String], required: true },
    reviews: {
      Cleanliness: { type: Number, required: true },
      Accuracy: { type: Number, required: true },
      'Check-in': { type: Number, required: true },
      Communication: { type: Number, required: true },
      Location: { type: Number, required: true },
      Value: { type: Number, required: true },
    },
    hostId: { type: String, required: true },
    summary: { type: String, required: true },
    description: {
      aboutPlace: { type: String, required: true },
      roomFacilities: { type: String, required: true },
      other: { type: String, required: true },
    },
    availableDates: [
      {
        startDate: { type: Date, required: true },
        endDate: { type: Date, required: true },
      },
    ],

    offers: { type: [String], required: true },
    houseRules: { type: [String], required: true },
    safetyPolicy: { type: [String], required: true },
    cancellationPolicy: { type: String, required: true },
    maxGuest: { type: String, required: true },
    isFeatured: { type: Boolean, required: true },
  },
  { timestamps: true },
);

export const Product =
  mongoose.models.Listing || mongoose.model<IProduct>('Product', ProductSchema);
