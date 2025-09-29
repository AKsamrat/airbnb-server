/* eslint-disable prettier/prettier */

import { Product } from './product.model';

/* eslint-disable prettier/prettier */
interface SearchParams {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: string;
  children?: string;
  infants?: string;
  page?: string;
  limit?: string;
}
const getAllProduct = async (query: SearchParams) => {
  const {
    destination,
    checkIn,
    checkOut,
    adults,
    children,
    infants,
    page = '1',
    limit = '10',
  } = query;

  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const skip = (pageNum - 1) * limitNum;

  let listings = await Product.find();

  if (destination) {
    listings = listings.filter((listing) =>
      listing.location.toLowerCase().includes(destination.toLowerCase()),
    );
  }

  if (checkIn && checkOut) {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    listings = listings.filter((listing) =>
      listing.availability.some(
        (range: { startDate: string; endDate: string }) =>
          checkInDate >= new Date(range.startDate) &&
          checkOutDate <= new Date(range.endDate),
      ),
    );
  }

  const totalGuests =
    Number(adults || 0) + Number(children || 0) + Number(infants || 0);

  if (totalGuests > 0) {
    listings = listings.filter((listing) => listing.maxGuests >= totalGuests);
  }

  const total = listings.length;
  const paginatedListings = listings.slice(skip, skip + limitNum);

  return {
    total,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(total / limitNum),
    data: paginatedListings,
  };
};

export const getPopularHomesService = async (location: string) => {
  try {
    //  Case-insensitive search for location
    const products = await Product.find({
      location: { $regex: location, $options: 'i' },
    }).limit(8);

    return products;
  } catch (error) {
    console.error('Error in getPopularHomesByDestinationService:', error);
    throw new Error('Failed to fetch popular homes');
  }
};
const getFeaturedProducts = async () => {
  return await Product.find({ isFeatured: true }).limit(10); // Top 10 featured home
};

const getNextMonthAvailableProducts = async () => {
  const products = await Product.find().limit(10);

  return products;
};
const getSingleProduct = async (id: string) => {
  const product = await Product.findById(id);

  return product;
};

export const productService = {
  getAllProduct,
  getPopularHomesService,
  getFeaturedProducts,
  getNextMonthAvailableProducts,
  getSingleProduct,
};
