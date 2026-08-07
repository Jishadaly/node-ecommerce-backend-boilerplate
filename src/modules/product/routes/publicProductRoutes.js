import express from 'express';
import { getProducts, getProductById } from '../controllers/productController.js';
import { validate } from '../../../frameworks/middlewares/validateMiddleware.js';
import { filterProductSchema } from '../validators/productValidator.js';

const router = express.Router();

router.get('/', validate(filterProductSchema), getProducts);
router.get('/:id', getProductById);

export default router;