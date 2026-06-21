import type { ListResponse, SingleResponse } from "~/types/api";
import type { IProduct, IProductBase, IProductListFilter, UpdatedProduct } from "~/types/products";

export const useProduct = () => {

    const products = ref<IProduct[]>([]);
    const product = ref<IProduct | null>(null);
    const loading = ref(false);
    const error = ref<unknown>(null);

    const total = ref(0);
    const page = ref(1);
    const limit = ref(10);
    const totalPages = ref(0);

    const getAllProducts = async (filters: IProductListFilter = {}) => {
        try {
            loading.value = true;
            error.value = null;

            const params = new URLSearchParams();

            if (filters.page) params.append('page', String(filters.page));
            if (filters.limit) params.append('limit', String(filters.limit));
            if (filters.search) params.append('search', filters.search);
            if (filters.category) params.append('category', filters.category);
            if (filters.minPrice !== undefined) params.append('minPrice', String(filters.minPrice));
            if (filters.maxPrice !== undefined) params.append('maxPrice', String(filters.maxPrice));
            if (filters.isPublic !== undefined) params.append('isPublic', String(filters.isPublic));

            const queryString = params.toString();

            const response = await $fetch<ListResponse<IProduct>>(
                '/api/products', 
                {
                    method: 'GET',
                    params: {
                        page: filters.page,
                        limit: filters.limit,
                        search: filters.search,
                        category: filters.category,
                        minPrice: filters.minPrice,
                        maxPrice: filters.maxPrice,
                        isPublic: filters.isPublic,
                    }
                }
            );

            products.value = response.data;

            total.value = response.meta.total;
            page.value = response.meta.page;
            limit.value = response.meta.limit;
            totalPages.value = response.meta.totalPages;

            return response;

        } catch (e) {

            error.value = e;
            products.value = [];
            throw e;

        } finally {
            loading.value = false;
        }
    };

    const getProductById = async (id: string) => {
        try {
            if (!id) return null;

            loading.value = true;
            error.value = null;

            const response = await $fetch<SingleResponse<IProduct>>(`/api/products/${id}`);
            product.value = response.data;

            return product.value;

        } catch (e) {

            error.value = e;
            product.value = null;
            throw e;

        } finally {

            loading.value = false;

        }
    };

    const createProduct = async (data: IProductBase) => {
        try {
            loading.value = true;
            error.value = null;

            const response = await $fetch<SingleResponse<IProduct>>(
                '/api/products', 
                    {
                    method: 'POST',
                    body: data,
                }
            );

            products.value.unshift(response.data);
            total.value += 1;

            return response.data;

        } catch (e) {
            error.value = e;
            throw e;
        } finally {
            loading.value = false;
        }
    };

    const updateProduct = async (id: string, data: Partial<IProductBase>) => {
        try {
            loading.value = true;
            error.value = null;

            const response = await $fetch<SingleResponse<IProduct>>(
                `/api/products/${id}`, 
                {
                    method: 'PUT',
                    body: data,
                }
            );

            updateLocalProduct(response.data);

            return response.data;

        } catch (e) {

            error.value = e;
            throw e;

        } finally {
            loading.value = false;
        }
    };

    const deleteProduct = async (id: string) => {
        try {
            loading.value = true;
            error.value = null;

            await $fetch(
                `/api/products/${id}`, 
                {
                    method: 'DELETE',
                }
            );

            deleteLocalProduct(id);
            
        } catch (e) {
            error.value = e;
            throw e;
        } finally {
            loading.value = false;
        }
    };

    const resetFilters = () => {
        page.value = 1;
        limit.value = 10;
    };

    const clearError = () => {
        error.value = null;
    };

    const setPage = (newPage: number) => {
        page.value = newPage;
    };

    const setLimit = (newLimit: number) => {
        limit.value = newLimit;
    };

    const updateLocalProduct = async (product_: IProduct): Promise<UpdatedProduct> => {
        const index = products.value.findIndex(p => p.id === product_.id);

        if (index !== -1)
            products.value[index] = product_;

        if (product.value?.id === product_.id)
            product.value = product_;

        return {
            isCurrent: product.value?.id === product_.id,
            listIndex: index
        };
    }

    const deleteLocalProduct = async (id: string) => {

        products.value = products.value.filter(p => p.id !== id);
        total.value = Math.max(0, total.value - 1);

        if (product.value?.id === id)
            product.value = null;
    }

    return {
        products: readonly(products),
        product: readonly(product),
        loading: readonly(loading),
        error: readonly(error),
        total: readonly(total),
        page: readonly(page),
        limit: readonly(limit),
        totalPages: readonly(totalPages),

        getAllProducts,
        getProductById,
        createProduct,
        updateProduct,
        deleteProduct,
        resetFilters,
        clearError,
        setPage,
        setLimit,
    };
};