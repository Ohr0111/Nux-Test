import { z } from 'zod';

import { CreateProductInput, createProductSchema } from '~~/server/schemas/product';
import { zodToOpenAPI } from '~~/server/utils/openapi';
import { SingleResponse } from '~~/server/types/api_response';
import { createProduct } from '~~/server/repository/product';
import { IProduct } from '~~/server/types/product';

const openAPISchema = zodToOpenAPI(createProductSchema);

defineRouteMeta({
  openAPI: {
    tags: ['Product'],
    summary: 'Create a new product',
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: openAPISchema.properties,
            required: openAPISchema.required,
          },
        },
      },
    },
    responses: {
      201: {
        description: 'Product created sucessfully',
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
      500: {
        description: 'Internal server error',
      },
    },
  },
});

export default defineEventHandler(async (event): Promise<SingleResponse<IProduct>> => {
  try {

    const body = await readBody(event);
    const parsed: CreateProductInput = createProductSchema.parse(body);

    const product: IProduct = await createProduct(parsed);

    setResponseStatus(event, 201);

    return {
      data: product
    };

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