import { z } from 'zod';

import { ProductQueryList, productQueryListSchema } from '~~/server/schemas/product';
import { ListResponse } from '~~/server/types/api_response';
import { IProduct, IProductList } from '~~/server/types/product';
import { getAllProducts } from '~~/server/repository/product';

defineRouteMeta({
  openAPI: {
    tags: ['Product'],
    summary: 'List all products',
    description: 'Get a paginated list of products with optional filters',
    parameters: [
      { in: 'query', name: 'page', schema: { type: 'integer', default: 1 } },
      { in: 'query', name: 'limit', schema: { type: 'integer', default: 10 } },
      { in: 'query', name: 'search', schema: { type: 'string' } },
      { in: 'query', name: 'category', schema: { type: 'string' } },
      { in: 'query', name: 'minPrice', schema: { type: 'number' } },
      { in: 'query', name: 'maxPrice', schema: { type: 'number' } },
      { in: 'query', name: 'isPublic', schema: { type: 'boolean' } },
    ],
    responses: {
      200: {
        description: 'List of products',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                data: { type: 'array', items: { type: 'object' } },
                meta: {
                  type: 'object',
                  properties: {
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    limit: { type: 'integer' },
                    totalPages: { type: 'integer' },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
});

export default defineEventHandler(async (event): Promise<ListResponse<IProduct>> => {
  try {
    
    const query = getQuery(event);
    let parsed: ProductQueryList = productQueryListSchema.parse(query);

    const dat: IProductList = await getAllProducts(parsed);

    return {
      data: dat.products,
      meta: {
        limit: dat.limit,
        page: dat.page,
        total: dat.total,
        totalPages: dat.totalPages
      }
    }

  } catch (error) {
    if (error instanceof z.ZodError)
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        data: error.errors,
      });
    
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
    });

  }
});