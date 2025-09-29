/* eslint-disable prettier/prettier */

import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import mongoose from 'mongoose';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { productService } from './product.service';

/* eslint-disable prettier/prettier */
const getAllProduct = catchAsync(async (req, res) => {
  console.log(req.query);

  const result = await productService.getAllProduct(req.query);

  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Place retrived successfully',
    data: result,
  });
});

const getPopularHomesController = catchAsync(
  async (req: Request, res: Response) => {
    const { location } = req.query;
    // console.log(location);

    if (!location) {
      return sendResponse(res, {
        statusCode: StatusCodes.BAD_REQUEST,
        success: false,
        message: 'location is required',
        data: null,
      });
    }

    const result = await productService.getPopularHomesService(
      location as string,
    );

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: 'Popular homes retrieved successfully',
      data: result,
    });
  },
);
export const getFeaturedProducts = async (req: Request, res: Response) => {
  try {
    const products = await productService.getFeaturedProducts();
    res.json({
      success: true,
      message: 'Featured products fetched successfully',
      data: products,
    });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: 'Failed to fetch featured products' });
  }
};

const getNextMonthAvailable = catchAsync(async (req, res) => {
  const result = await productService.getNextMonthAvailableProducts();

  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Next month available homes retrieved successfully',
    data: result,
  });
});
const getSingleProduct = catchAsync(async (req, res) => {
  const { id } = req.params;
  console.log(id);
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(400)
      .json({ status: false, message: 'Invalid product ID' });
  }
  const result = await productService.getSingleProduct(id);

  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Next month available homes retrieved successfully',
    data: result,
  });
});

export const productController = {
  getAllProduct,
  getPopularHomesController,
  getFeaturedProducts,
  getNextMonthAvailable,
  getSingleProduct,
};
