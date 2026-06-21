<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-3xl font-bold text-gray-900 text-left mb-8">Products</h1>

      <div class="bg-white rounded-xl shadow-sm border border-gray-200 mb-8 sticky top-0 z-10">
        <div class="p-4 flex flex-wrap items-center gap-3 border-b border-gray-200 justify-end">
          <div class="relative flex-1 min-w-[280px] max-w-[400px] order-last sm:order-none">
            <input
              v-model="filters.search"
              type="text"
              class="w-full ps-3 pe-9 py-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search products..."
              @input="applyFilters"
            />
            <div class="absolute inset-y-0 end-0 flex items-center pe-3 pointer-events-none">
              <svg class="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
              </svg>
            </div>
          </div>

          <div class="relative">
            <button
              id="dropdownFilterButton"
              data-dropdown-toggle="dropdownFilter"
              class="shrink-0 inline-flex items-center justify-center text-gray-700 bg-gray-50 border border-gray-300 hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm px-4 py-2.5 focus:outline-none"
              type="button"
            >
              <svg class="w-4 h-4 me-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M18.796 4H5.204a1 1 0 0 0-.753 1.659l5.302 6.058a1 1 0 0 1 .247.659v4.874a.5.5 0 0 0 .2.4l3 2.25a.5.5 0 0 0 .8-.4v-7.124a1 1 0 0 1 .247-.659l5.302-6.059c.566-.646.106-1.658-.753-1.658Z"/>
              </svg>
              Filter by
              <svg class="w-4 h-4 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
              </svg>
            </button>

            <div id="dropdownFilter" class="z-10 hidden bg-white border border-gray-200 rounded-lg shadow-lg w-72">
              <div class="p-4 space-y-3">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    v-model="filters.category"
                    type="text"
                    placeholder="Enter category..."
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    @input="applyFilters"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
                  <div class="flex items-center gap-2">
                    <input
                      v-model.number="filters.minPrice"
                      type="number"
                      min="0"
                      step="5"
                      placeholder="Min price"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      @input="applyFilters"
                    />
                    <span class="text-gray-400">—</span>
                    <input
                      v-model.number="filters.maxPrice"
                      type="number"
                      min="0"
                      step="5"
                      placeholder="Max price"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      @input="applyFilters"
                    />
                  </div>
                </div>
                <button
                  @click="resetFilters"
                  class="w-full mt-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="hasActiveFilters" class="px-4 py-2.5 flex flex-wrap items-center gap-2">
          <span class="text-sm text-gray-500">Active filters:</span>
          <span
            v-if="filters.search"
            class="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
          >
            Search: {{ filters.search }}
            <button @click="filters.search = ''; applyFilters()" class="hover:text-blue-900 text-blue-500">×</button>
          </span>
          <span
            v-if="filters.category"
            class="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
          >
            Category: {{ filters.category }}
            <button @click="filters.category = ''; applyFilters()" class="hover:text-blue-900 text-blue-500">×</button>
          </span>
          <span
            v-if="filters.minPrice !== undefined || filters.maxPrice !== undefined"
            class="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
          >
            Price: {{ filters.minPrice !== undefined ? filters.minPrice : '0' }} - {{ filters.maxPrice !== undefined ? filters.maxPrice : '∞' }}
            <button @click="filters.minPrice = undefined; filters.maxPrice = undefined; applyFilters()" class="hover:text-blue-900 text-blue-500">×</button>
          </span>
          <button
            @click="resetFilters"
            class="text-sm text-gray-500 hover:text-gray-700 font-medium"
          >
            Clear all
          </button>
        </div>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>

      <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center">
        {{ error }}
      </div>

      <div v-else-if="products.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">No products found</p>
      </div>

      <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>

      <div v-if="totalPages > 1" class="mt-8 flex justify-center">
        <nav class="flex items-center gap-2">
          <button
            @click="goToPage(page - 1)"
            :disabled="page <= 1"
            class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <span class="px-4 py-2 text-sm text-gray-700">
            {{ page }} / {{ totalPages }}
          </span>
          <button
            @click="goToPage(page + 1)"
            :disabled="page >= totalPages"
            class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, computed, onMounted } from 'vue'

  const {
    products,
    total,
    page,
    totalPages,
    loading,
    error,
    getAllProducts,
    setPage,
    resetFilters: resetFiltersComposable,
  } = useProduct()

  const toast = useToast()

  const filters = reactive({
    search: '',
    category: '',
    minPrice: undefined as number | undefined,
    maxPrice: undefined as number | undefined,
    isPublic: true as boolean | undefined,
  })

  const hasActiveFilters = computed(() => {
    return !!(filters.search || filters.category || filters.minPrice !== undefined || filters.maxPrice !== undefined)
  })

  const priceError = ref('')

  onMounted(() => {
    loadProducts()
  })

  async function loadProducts() {
    if (filters.minPrice && filters.maxPrice && filters.minPrice > filters.maxPrice) {
      showToastMessage(
        toast, 
        'Minimum price cannot be greater than maximum price', 
        'error'
      )
      filters.minPrice = undefined
      return
    }

    priceError.value = ''

    await getAllProducts({
      page: page.value,
      limit: 12,
      search: filters.search || undefined,
      category: filters.category || undefined,
      minPrice: filters.minPrice || undefined,
      maxPrice: filters.maxPrice || undefined,
      isPublic: true,
    })
  }

  function applyFilters() {
    setPage(1)
    loadProducts()
  }

  function resetFilters() {
    filters.search = ''
    filters.category = ''
    filters.minPrice = undefined
    filters.maxPrice = undefined
    priceError.value = ''
    resetFiltersComposable()
    loadProducts()
  }

  function goToPage(newPage: number) {
    if (newPage < 1 || newPage > totalPages.value) return
    setPage(newPage)
    loadProducts()
  }
</script>