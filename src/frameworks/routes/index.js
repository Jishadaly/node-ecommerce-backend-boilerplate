import express from 'express';
import adminRouter from './admin.routes.js';
import publicProductRouter from '../../modules/product/routes/publicProductRoutes.js';
import { register, login, verifyOtp, refresh } from '../../modules/auth/controllers/authController.js';
import { validate } from '../middlewares/validateMiddleware.js';
import {
  registerSchema,
  loginSchema,
  verifyOtpSchema,
  refreshTokenSchema
} from '../../modules/auth/validators/authValidator.js';

const indexRouter = express.Router();

// Health Check
indexRouter.get('/health', (req, res) => res.status(200).json({ status: 'UP' }));

// Auth Routes
indexRouter.post('/auth/register', validate(registerSchema), register);
indexRouter.post('/auth/verify-otp', validate(verifyOtpSchema), verifyOtp);
indexRouter.post('/auth/login', validate(loginSchema), login);
indexRouter.post('/auth/refresh-token', validate(refreshTokenSchema), refresh);

// Customer / Public Product Routes
indexRouter.use('/products', publicProductRouter);

// Protected Admin Domain Routes
indexRouter.use('/admin', adminRouter);

export default indexRouter;