import { prisma } from '~~/server/utils/prisma';
import type { Product } from '~~/generated/prisma/client';
import type { CreateProductInput, ProductQueryList, UpdateProductInput } from '~~/server/schemas/product';
import { IProduct, IProductList } from '../types/product';

export async function createProduct(data: CreateProductInput): Promise<IProduct> {
    const product = await prisma.product.create({ data });
    return await toIProduct(product);
}

export async function updateProduct(id: string, data: UpdateProductInput): Promise<IProduct> {
    const product = await prisma.product.update({
        where: { id },
        data: data,
    });
    return await toIProduct(product);
}

export async function deleteProduct(id: string): Promise<IProduct | null> {
    try {
        const product = await prisma.product.delete({
            where: { id }
        });
        return await toIProduct(product);
    } catch {
        return null;
    }
}

export async function getAllProducts(queryFilters: ProductQueryList): Promise<IProductList> {
    const filters_: any = {};
    
    queryFilters.search ? filters_.name = { contains: queryFilters.search, mode: 'insensitive' } : null;
    queryFilters.category ? filters_.category = { contains: queryFilters.category, mode: 'insensitive' } : null;

    if (queryFilters.minPrice !== undefined || queryFilters.maxPrice !== undefined) {
        filters_.price = {};
        if (queryFilters.minPrice !== undefined) filters_.price.gte = queryFilters.minPrice;
        if (queryFilters.maxPrice !== undefined) filters_.price.lte = queryFilters.maxPrice;
    }

    queryFilters.isPublic ? filters_.isPublic = queryFilters.isPublic : null;

    const page = queryFilters.page ?? 1;
    const limit = queryFilters.limit ?? 10;

    const products: Product[] = await prisma.product.findMany({
        where: filters_,
        skip: limit > 0 ? (page - 1) * limit : undefined,
        take: limit > 0 ? limit : undefined,
        orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.product.count({ where: filters_ });

    return {
        limit: limit,
        page: page,
        products: await toIIProductList(products),
        total: total,
        totalPages: limit > 0 ? Math.ceil(total / limit) : 1
    };
}

export async function getProductById(id: string): Promise<IProduct | null> {
    const product = await prisma.product.findUnique({
        where: { id },
    });
    
    if (!product) return null;
    
    return await toIProduct(product);
}

async function toIProduct(product: Product): Promise<IProduct> {
    return {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        category: product.category,
        imageUrl: product.imageUrl,
        isPublic: product.isPublic,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt
    };
}

async function toIIProductList(products: Product[]): Promise<IProduct[]> {
    return await Promise.all(products.map(toIProduct));
}