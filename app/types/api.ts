export interface PaginationQueryFilter{
    page?: number;
    limit?: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ListResponse <T> {
  data: T[];
  meta: PaginationMeta;
}

export interface SingleResponse <T> {
  data: T;
}