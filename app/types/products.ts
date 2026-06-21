import type { PaginationQueryFilter } from "./api";

export interface IProductBase {
  name: string;
  description: string | null;
  price: number;
  stock: number;
  category: string;
  imageUrl: string | null;
  isPublic: boolean;
}

export interface IProduct extends IProductBase {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProductListFilter extends PaginationQueryFilter {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    isPublic?: boolean;
}

export interface UpdatedProduct {
  listIndex: number;
  isCurrent: boolean;
}