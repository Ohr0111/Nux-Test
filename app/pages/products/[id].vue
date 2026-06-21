<template>
  <div v-if="loading" class="min-h-screen bg-gray-50 flex justify-center items-center">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>

  <div v-else-if="error" class="min-h-screen bg-gray-50 flex justify-center items-center px-4">
    <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg w-full max-w-2xl">
      {{ error }}
    </div>
  </div>

  <div v-else-if="product" class="min-h-screen bg-gray-50 flex flex-col">
    <div class="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex items-stretch">
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden w-full flex flex-col relative">
        <button
          @click="router.back()"
          class="absolute top-4 left-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-md border border-gray-200 transition-colors"
          aria-label="Go back"
        >
          <svg class="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>

        <div class="w-full bg-gray-100 flex items-center justify-center p-8">
          <img
            :src="product.imageUrl || 'https://placehold.co/600x400/e5e7eb/9ca3af?text=No+Image'"
            :alt="product.name"
            class="w-full max-w-2xl h-auto max-h-[50vh] object-contain rounded-lg"
          />
        </div>

        <div class="p-6 md:p-8 flex flex-col flex-1">
          <div class="flex-1">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {{ product.category }}
            </span>
            <h1 class="text-3xl font-bold text-gray-900 mt-3">{{ product.name }}</h1>
            <p class="text-gray-600 mt-4 leading-relaxed text-base">
              {{ product.description || 'No description available' }}
            </p>
          </div>

          <div class="mt-8 pt-6 border-t border-gray-200">
            <div class="flex items-center justify-between">
              <div>
                <span class="text-sm text-gray-500">Price</span>
                <p class="text-4xl font-bold text-gray-900 mt-1">${{ product.price.toFixed(2) }}</p>
              </div>
              <div class="text-right">
                <span class="text-sm text-gray-500">Stock</span>
                <p
                  :class="[
                    'text-4xl font-bold mt-1',
                    product.stock === 0 ? 'text-red-600' : 'text-green-600'
                  ]"
                >
                  {{ product.stock === 0 ? 'Out of Stock' : `${product.stock} units` }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
    import { onMounted } from 'vue'
    import { useRouter } from 'vue-router'

    const router = useRouter()
    const route = useRoute()
    const { product, loading, error, getProductById } = useProduct()

    const productId = route.params.id as string

    onMounted(() => {
    if (productId) {
        getProductById(productId)
    }
    })
</script>