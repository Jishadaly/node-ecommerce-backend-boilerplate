import express from 'express';
import {
  createProduct,
  updateProduct,
  deleteProduct,
  createVariant
} from '../controllers/productController.js';
import { validate } from '../../../frameworks/middlewares/validateMiddleware.js';
import {
  createProductSchema,
  updateProductSchema,
  createVariantSchema
} from '../validators/productValidator.js';

const router = express.Router();

router.post('/', validate(createProductSchema), createProduct);
router.put('/:id', validate(updateProductSchema), updateProduct);
router.delete('/:id', deleteProduct);

// Variant Nested Endpoint
router.post('/:productId/variants', validate(createVariantSchema), createVariant);

export default router;