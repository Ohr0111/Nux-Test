<!-- app/components/ProductCard.vue -->
<template>
  <div class="w-full bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
    <div class="aspect-[3/2] bg-gray-100 rounded-t-lg overflow-hidden">
      <img
        :src="product.imageUrl || 'https://placehold.co/300x200/e5e7eb/9ca3af?text=No+Image'"
        :alt="product.name"
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
    </div>

    <div class="p-4 flex flex-col flex-1">
      <div class="flex-1">
        <span class="inline-block text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mb-3">
          {{ product.category }}
        </span>
        <h5 class="text-lg font-bold text-gray-900 line-clamp-2 leading-tight">
          {{ product.name }}
        </h5>
      </div>

      <div class="mt-6 pt-4 border-t border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <span class="text-3xl font-extrabold text-gray-900">
            ${{ product.price.toFixed(2) }}
          </span>
          <span
            v-if="product.stock === 0"
            class="text-sm font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full"
          >
            Out of Stock
          </span>
          <span
            v-else
            class="text-sm font-medium text-gray-600"
          >
            {{ product.stock }} left
          </span>
        </div>

        <NuxtLink
          :to="`/products/${product.id}`"
          class="block w-full text-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 focus:outline-none transition-colors mt-3"
        >
          View Details
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IProduct } from '~/types/products'

defineProps<{
  product: IProduct
}>()
</script>

<style scoped>
    .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    }
</style>