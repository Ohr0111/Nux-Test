import { z } from 'zod';

import { updateProductSchema } from '~~/server/schemas/product';
import { zodToOpenAPI } from '~~/server/utils/openapi';
import { SingleResponse } from '~~/server/types/api_response';
import { getProductById } from '~~/server/repository/product';
import { IProduct } from '~~/server/types/product';

const openAPISchema = zodToOpenAPI(updateProductSchema);

defineRouteMeta({
  openAPI: {
    tags: ['Product'],
    summary: 'Get a product by id',
    parameters: [
      { in: 'path', name: 'id', required: true },
    ],
    responses: {
      200: {
        description: 'Ok',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                ...openAPISchema.properties,
                createdAt: { type: 'string', format: 'date-time' },
                updatedAt: { type: 'string', format: 'date-time' },
              },
            },
          },
        },
      },
      400: {
        description: 'Validation error',
      },
      404: {
        description: 'Product not found',
      },
      500: {
        description: 'Internal server error',
      },
    },
  },
});

export default defineEventHandler(async (event): Promise<SingleResponse<IProduct>> => {
  try {

    const id = getRouterParam(event, 'id');

    if (!id)
        throw createError({
        statusCode: 400,
        statusMessage: 'Product id is required',
        });

    const product: IProduct | null = await getProductById(id);

    if (!product) 
        throw createError({
            statusCode: 404,
            statusMessage: 'Product not found',
        });

    const response: SingleResponse<IProduct> = {
        data: product
    }

    return response;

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