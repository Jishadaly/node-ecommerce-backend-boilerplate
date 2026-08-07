import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { requireRole } from '../middlewares/roleMiddleware.js';
import adminProductRouter from '../../modules/product/routes/adminProductRoutes.js';

const adminRouter = express.Router();

// Enforce admin authentication across all /admin/* sub-routes
adminRouter.use(protect, requireRole(['admin']));

// Sub-routers
adminRouter.use('/products', adminProductRouter);

export default adminRouter;