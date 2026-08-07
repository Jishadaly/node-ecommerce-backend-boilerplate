import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
  sku: { type: String, required: true },
  color: { type: String },
  size: { type: String },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, default: 0 }
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    basePrice: { type: Number, required: true },
    images: [{ type: String }],
    variants: [variantSchema]
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', productSchema);