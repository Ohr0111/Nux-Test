import { z } from 'zod';
import { deleteProduct, getProductById } from '~~/server/repository/product';
import { IProduct } from '~~/server/types/product';

defineRouteMeta({
  openAPI: {
    tags: ['Product'],
    summary: 'Delete a product',
    parameters: [
      { in: 'path', name: 'id', required: true},
    ],
    responses: {
      204: {
        description: 'Product deleted successfully',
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

export default defineEventHandler(async (event) => {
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

    await deleteProduct(id);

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