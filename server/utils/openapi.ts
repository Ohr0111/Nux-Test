import { z } from 'zod';

type OpenAPIProperty = {
  type: string;
  format?: string;
  description?: string;
  example?: any;
  nullable?: boolean;
  enum?: string[];
};


export function zodToOpenAPI(schema: z.ZodObject<any>) {
  const shape = schema.shape;
  const properties: Record<string, OpenAPIProperty> = {};
  const required: string[] = [];

  for (const [key, value] of Object.entries(shape)) {
    let isRequired = true;
    let innerSchema = value;

    if (value instanceof z.ZodOptional) {
      isRequired = false;
      innerSchema = value._def.innerType;
    }

    const propInfo = getTypeInfo(innerSchema);
    properties[key] = propInfo;

    if (isRequired) {
      required.push(key);
    }
  }

  return { properties, required };
}

function getTypeInfo(schema: z.ZodTypeAny): OpenAPIProperty {
  if (schema instanceof z.ZodString) {
    return { type: 'string' };
  }
  if (schema instanceof z.ZodNumber) {
    return { type: 'number' };
  }
  if (schema instanceof z.ZodBoolean) {
    return { type: 'boolean' };
  }
  if (schema instanceof z.ZodDate) {
    return { type: 'string', format: 'date-time' };
  }
  if (schema instanceof z.ZodArray) {
    return { type: 'array' };
  }
  if (schema instanceof z.ZodEnum) {
    return { type: 'string', enum: schema.options };
  }
  if (schema instanceof z.ZodNullable) {
    const inner = getTypeInfo(schema._def.innerType);
    return { ...inner, nullable: true };
  }
  return { type: 'string' };
}