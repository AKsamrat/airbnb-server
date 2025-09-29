/* eslint-disable prettier/prettier */
import { Router } from 'express';
import { productController } from './product.controller';

const productRouters = Router();

productRouters.get('/', productController.getAllProduct);
productRouters.get('/popularHome', productController.getPopularHomesController);
productRouters.get('/featured', productController.getFeaturedProducts);
productRouters.get(
  '/available-next-month',
  productController.getNextMonthAvailable,
);
productRouters.get('/:id', productController.getSingleProduct);

export default productRouters;
