export interface IProduct {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  category: string;
  imageUrl: string | null;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductList {
  products: IProduct[];
  total: number,
  page: number,
  limit: number,
  totalPages: number
}