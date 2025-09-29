import cors from 'cors';
import express, { Request, Response } from 'express';
import { globalErrorHandler } from './middlewares/globalErrorHandler';
import blogRouters from './module/blog/blog.route';
import productRouters from './module/product/product.route';
import userRouter from './module/user/user.router';

const app = express();

// middleware
app.use(cors({ origin: 'http://localhost:3000' }));
// app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/api/admin', userRouter);
app.use('/api/auth', userRouter);
app.use('/api/blogs', blogRouters);
app.use('/api/products', productRouters);

// POST: /api/user/create-user

app.get('/', (req: Request, res: Response) => {
  res.send({
    status: true,
    message: 'Server Live ⚡',
  });
});

app.use(globalErrorHandler);

app.use('*', (req: Request, res: Response) => {
  res.status(404).json({
    status: false,
    message: 'Route not found',
  });
});

export default app;
