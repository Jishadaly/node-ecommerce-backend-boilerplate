import { ProductRepository } from '../repository/productRepository.js';
import { ApiError } from '../../../utils/apiError.js';
import HttpStatusCode from '../../../config/httpStatusCode.js';

const productRepository = new ProductRepository();

export class ProductService {
  async createProduct(productData) {
    return await productRepository.createProductWithTransaction(productData);
  }

  async getProducts(filters) {
    return await productRepository.findProducts(filters);
  }

  async getProductById(id) {
    const product = await productRepository.findById(id);
    if (!product) {
      throw new ApiError(HttpStatusCode.NOT_FOUND, 'Product not found');
    }
    return product;
  }

  async updateProduct(id, updateData) {
    const product = await productRepository.updateProduct(id, updateData);
    if (!product) {
      throw new ApiError(HttpStatusCode.NOT_FOUND, 'Product not found');
    }
    return product;
  }

  async deleteProduct(id) {
    const product = await productRepository.deleteProduct(id);
    if (!product) {
      throw new ApiError(HttpStatusCode.NOT_FOUND, 'Product not found');
    }
    return true;
  }

  async createVariant(productId, variantData) {
    const variant = await productRepository.addVariant(productId, variantData);
    if (!variant) {
      throw new ApiError(HttpStatusCode.NOT_FOUND, 'Product not found to add variant');
    }
    return variant;
  }
}