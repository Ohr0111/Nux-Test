import { z } from 'zod';

export const apiQuerySchema = z.object({
  page: z.coerce.number().min(1, 'Page number must be greater than 0').int().positive().optional(),
  limit: z.coerce.number().int().positive().optional(),
});

export type ApiQuery = z.infer<typeof apiQuerySchema>;