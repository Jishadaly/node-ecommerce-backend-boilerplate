import { ProductService } from '../service/productService.js';
import { sendSuccess } from '../../../utils/apiResponse.js';
import HttpStatusCode from '../../../config/httpStatusCode.js';

const productService = new ProductService();

export const createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    sendSuccess(res, 'Product created successfully', { product }, HttpStatusCode.CREATED);
  } catch (error) {
    next(error);
  }
};

export const createVariant = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const variant = await productService.createVariant(productId, req.body);
    sendSuccess(res, 'Product variant created successfully', { variant }, HttpStatusCode.CREATED);
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const data = await productService.getProducts(req.query);
    sendSuccess(res, 'Products fetched successfully', data, HttpStatusCode.OK);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    sendSuccess(res, 'Product retrieved successfully', { product }, HttpStatusCode.OK);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    sendSuccess(res, 'Product updated successfully', { product }, HttpStatusCode.OK);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    await productService.deleteProduct(req.params.id);
    sendSuccess(res, 'Product deleted successfully', null, HttpStatusCode.OK);
  } catch (error) {
    next(error);
  }
};