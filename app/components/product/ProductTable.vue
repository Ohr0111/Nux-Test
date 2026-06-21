<template>
  <div class="relative overflow-x-auto bg-white shadow-sm rounded-lg border border-gray-200">
    <table class="w-full text-sm text-left text-gray-700">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
        <tr>
          <th scope="col" class="p-4">
            <div class="flex items-center">
              <input
                id="checkbox-all"
                type="checkbox"
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
              />
              <label for="checkbox-all" class="sr-only">Select all</label>
            </div>
          </th>
          <th scope="col" class="px-6 py-3 font-medium">Product</th>
          <th scope="col" class="px-6 py-3 font-medium">Category</th>
          <th scope="col" class="px-6 py-3 font-medium">Price</th>
          <th scope="col" class="px-6 py-3 font-medium">Stock</th>
          <th scope="col" class="px-6 py-3 font-medium">Status</th>
          <th scope="col" class="px-6 py-3 font-medium">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-if="loading"
          class="bg-white border-b border-gray-200"
        >
          <td colspan="7" class="px-6 py-12 text-center text-gray-500">
            <div class="flex justify-center items-center gap-2">
              <div class="w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
              Loading...
            </div>
          </td>
        </tr>
        <tr
          v-else-if="error"
          class="bg-white border-b border-gray-200"
        >
          <td colspan="7" class="px-6 py-12 text-center text-red-500">
            {{ error }}
          </td>
        </tr>
        <tr
          v-else-if="products.length === 0"
          class="bg-white border-b border-gray-200"
        >
          <td colspan="7" class="px-6 py-12 text-center text-gray-500">
            No products available
          </td>
        </tr>
        <tr
          v-else
          v-for="product in products"
          :key="product.id"
          class="bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <td class="w-4 p-4">
            <div class="flex items-center">
              <input
                :id="'checkbox-' + product.id"
                type="checkbox"
                class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
              />
              <label :for="'checkbox-' + product.id" class="sr-only">Select product</label>
            </div>
          </td>
          <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
            <div class="flex items-center gap-3">
              <img
                :src="product.imageUrl || 'https://placehold.co/40x40?text=Product'"
                :alt="product.name"
                class="w-10 h-10 object-cover rounded-lg"
              />
              <div>
                {{ product.name }}
                <div class="font-normal text-gray-500 text-xs truncate max-w-xs">
                  {{ product.description || 'No description' }}
                </div>
              </div>
            </div>
          </th>
          <td class="px-6 py-4">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {{ product.category }}
            </span>
          </td>
          <td class="px-6 py-4 font-semibold text-gray-900">
            ${{ product.price.toFixed(2) }}
          </td>
          <td class="px-6 py-4">
            <span :class="[
              'font-medium',
              product.stock === 0 ? 'text-red-600' : 'text-gray-700'
            ]">
              {{ product.stock }}
            </span>
          </td>
          <td class="px-6 py-4">
            <span :class="[
              'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
              product.isPublic ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            ]">
              {{ product.isPublic ? 'Public' : 'Private' }}
            </span>
          </td>
          <td class="px-6 py-4">
            <div class="flex items-center gap-2">
              <button
                @click="$emit('edit', product)"
                class="text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-1.5 rounded-lg transition-colors"
                title="Edit"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                @click="$emit('delete', product)"
                class="text-red-600 hover:text-red-800 hover:bg-red-50 p-1.5 rounded-lg transition-colors"
                title="Delete"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <Pagination
      :page="page"
      :total-pages="totalPages"
      :total="total"
      :items-per-page="10"
      @pageChange="(p) => $emit('pageChange', p)"
    />
  </div>
</template>

<script setup lang="ts">
  import type { IProduct } from '~/types/products'
  import Pagination from '../utils/Pagination.vue';

  defineProps<{
    products: IProduct[]
    total: number
    page: number
    totalPages: number
    loading?: boolean
    error?: string | null
  }>()

  defineEmits<{
    edit: [product: IProduct]
    delete: [product: IProduct]
    pageChange: [page: number]
  }>()
</script>