import { z } from 'zod';
import { apiQuerySchema } from './api_schema';

const productBaseSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  price: z.number().nonnegative('Price must be greater than 0'),
  stock: z.number().int().nonnegative('Stock must be greater than or equals to 0'),
  category: z.string().min(1, 'Product category is required'),
  imageUrl: z.string().optional().nullable().transform(val => val === '' ? null : val),
  isPublic: z.boolean().default(true),
});

export const createProductSchema = productBaseSchema;
export const updateProductSchema = productBaseSchema.partial();

export const productFilterSchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  isPublic: z.enum(['true', 'false']).transform(val => val === 'true').optional(),
});

export const productQueryListSchema = apiQuerySchema.merge(productFilterSchema);

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type productFilter = z.infer<typeof productFilterSchema>;
export type ProductQueryList = z.infer<typeof productQueryListSchema>;