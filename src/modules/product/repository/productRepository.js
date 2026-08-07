import mongoose from 'mongoose';
import { Product } from '../models/productModel.js';

export class ProductRepository {
  /**
   * Create a new product with variants and images using a transaction
   */
  async createProductWithTransaction(productData) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const product = new Product(productData);
      await product.save({ session });

      await session.commitTransaction();
      session.endSession();
      return product;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  async findProducts({ search, category, minPrice, maxPrice, page = 1, limit = 10 }) {
    const query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (category) {
      query.category = category;
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      query.basePrice = {};
      if (minPrice !== undefined) query.basePrice.$gte = minPrice;
      if (maxPrice !== undefined) query.basePrice.$lte = maxPrice;
    }

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find(query).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Product.countDocuments(query)
    ]);

    return { products, total, page, totalPages: Math.ceil(total / limit) };
  }

  async findById(id) {
    return await Product.findById(id);
  }

  async updateProduct(id, updateData) {
    return await Product.findByIdAndUpdate(id, updateData, { new: true });
  }

  async deleteProduct(id) {
    return await Product.findByIdAndDelete(id);
  }

  async addVariant(productId, variantData) {
    const product = await Product.findById(productId);
    if (!product) return null;

    product.variants.push(variantData);
    await product.save();
    return product.variants[product.variants.length - 1];
  }
}