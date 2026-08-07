import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Name is required'),
    description: z.string().min(10, 'Description is required'),
    category: z.string().min(2, 'Category is required'),
    basePrice: z.number().positive('Base price must be positive'),
    images: z.array(z.string().url()).optional(),
    variants: z.array(
      z.object({
        sku: z.string().min(2, 'SKU is required'),
        color: z.string().optional(),
        size: z.string().optional(),
        price: z.number().positive('Price must be positive'),
        stock: z.number().int().nonnegative('Stock cannot be negative')
      })
    ).optional()
  })
});

export const updateProductSchema = z.object({
  params: z.object({ id: z.string().min(1, 'ID is required') }),
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    category: z.string().optional(),
    basePrice: z.number().positive().optional(),
    images: z.array(z.string()).optional()
  })
});

export const createVariantSchema = z.object({
  params: z.object({ productId: z.string().min(1, 'Product ID is required') }),
  body: z.object({
    sku: z.string().min(2, 'SKU is required'),
    color: z.string().optional(),
    size: z.string().optional(),
    price: z.number().positive('Price must be positive'),
    stock: z.number().int().nonnegative('Stock cannot be negative')
  })
});

export const filterProductSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    category: z.string().optional(),
    minPrice: z.coerce.number().optional(),
    maxPrice: z.coerce.number().optional(),
    page: z.coerce.number().default(1),
    limit: z.coerce.number().default(10)
  })
});