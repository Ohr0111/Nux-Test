<template>
  <div class="p-6">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Product Management</h1>
          <p class="text-sm text-gray-500 mt-1">Manage your products from this dashboard</p>
        </div>
        <button
          @click="openCreateModal"
          class="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm hover:shadow transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full sm:w-auto"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Add new
        </button>
      </div>

      <div class="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div class="p-4 flex flex-wrap items-center gap-3 border-b border-gray-200 justify-end">
          <div class="relative flex-1 min-w-[280px] max-w-[400px] order-last sm:order-none">
            <input
              v-model="filters.search"
              type="text"
              class="w-full ps-3 pe-9 py-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search by name..."
              @input="applyFilters"
            />
            <div class="absolute inset-y-0 end-0 flex items-center pe-3 pointer-events-none">
              <svg class="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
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
                <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M18.796 4H5.204a1 1 0 0 0-.753 1.659l5.302 6.058a1 1 0 0 1 .247.659v4.874a.5.5 0 0 0 .2.4l3 2.25a.5.5 0 0 0 .8-.4v-7.124a1 1 0 0 1 .247-.659l5.302-6.059c.566-.646.106-1.658-.753-1.658Z" />
              </svg>
              Filter by
              <svg class="w-4 h-4 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7" />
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
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    v-model="filters.isPublic"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    @change="applyFilters"
                  >
                    <option :value="undefined">All</option>
                    <option :value="true">Public</option>
                    <option :value="false">Private</option>
                  </select>
                </div>
                <button
                  @click="resetFiltersAndFetch"
                  class="w-full mt-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="hasActiveFilters" class="px-4 py-2.5 flex flex-wrap items-center gap-2 border-b border-gray-100">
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
          <span
            v-if="filters.isPublic !== undefined"
            class="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
          >
            Status: {{ filters.isPublic ? 'Public' : 'Private' }}
            <button @click="filters.isPublic = undefined; applyFilters()" class="hover:text-blue-900 text-blue-500">×</button>
          </span>
          <button
            @click="resetFiltersAndFetch"
            class="text-sm text-gray-500 hover:text-gray-700 font-medium"
          >
            Clear all
          </button>
        </div>
      </div>

      <div class="relative">
        <ProductTable
          :products="products"
          :total="total"
          :page="page"
          :total-pages="totalPages"
          :loading="loading"
          :error="error"
          @edit="openEditModal"
          @delete="handleDelete"
          @page-change="goToPage"
        />
      </div>
    </div>

    <ProductFormModal
      v-if="showModal"
      :product="selectedProduct"
      :is-loading="loading"
      @close="closeModal"
      @save="handleSave"
    />

    <ConfirmDeleteModal
      v-model="showDeleteModal"
      title="Delete Product"
      message="Are you sure you want to delete"
      item-type="product"
      confirm-label="Delete"
      :is-loading="loading"
      @confirm="handleConfirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, computed } from 'vue'
  import type { NotificationColor } from '@nuxt/ui'
  import type { IProduct, IProductBase } from '~/types/products'
  import ConfirmDeleteModal from '~/components/utils/ConfirmDeleteModal.vue'
  import ProductFormModal from '~/components/product/ProductFormModal.vue'
  import ProductTable from '~/components/product/ProductTable.vue'

  const {
    products,
    total,
    page,
    totalPages,
    loading,
    error,
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    setPage,
    resetFilters: resetFiltersComposable,
  } = useProduct()

  const toast = useToast()

  const filters = reactive({
    search: '',
    category: '',
    minPrice: undefined as number | undefined,
    maxPrice: undefined as number | undefined,
    isPublic: undefined as boolean | undefined,
  })

  const hasActiveFilters = computed(() => {
    return !!(filters.search || filters.category || filters.minPrice !== undefined || filters.maxPrice !== undefined || filters.isPublic !== undefined)
  })

  const showModal = ref(false)
  const showDeleteModal = ref(false)
  const selectedProduct = ref<IProduct | null>(null)
  const productToDelete = ref<IProduct | null>(null)

  await loadProducts()

  async function loadProducts() {
    if (filters.minPrice && filters.maxPrice && filters.minPrice > filters.maxPrice) {
      showToastMessage('Minimum price cannot be greater than maximum price', 'error')
      filters.minPrice = undefined
      return
    }

    try {
      await getAllProducts({
        page: page.value,
        limit: 10,
        search: filters.search || undefined,
        category: filters.category || undefined,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        isPublic: filters.isPublic,
      })
    } catch (e) {
      showToastMessage('Failed to load products', 'error')
    }
  }

  function applyFilters() {
    setPage(1)
    loadProducts()
  }

  function resetFiltersAndFetch() {
    filters.search = ''
    filters.category = ''
    filters.minPrice = undefined
    filters.maxPrice = undefined
    filters.isPublic = undefined
    resetFiltersComposable()
    loadProducts()
    showToastMessage('Filters cleared', 'info')
  }

  function goToPage(newPage: number) {
    if (newPage < 1 || newPage > totalPages.value) {
      return
    }
    setPage(newPage)
    loadProducts()
  }

  function openCreateModal() {
    selectedProduct.value = null
    showModal.value = true
  }

  function openEditModal(product: IProduct) {
    selectedProduct.value = product
    showModal.value = true
  }

  function handleDelete(product: IProduct) {
    productToDelete.value = product
    showDeleteModal.value = true
  }

  async function handleConfirmDelete() {
    if (!productToDelete.value) {
      return
    }
    try {
      await deleteProduct(productToDelete.value.id)
      closeDeleteModal()
      showToastMessage('Product deleted successfully', 'success')
      loadProducts()
    } catch (e) {
      showToastMessage('Failed to delete product', 'error')
    }
  }

  async function handleSave(data: IProductBase) {
    try {
      if (selectedProduct.value) {
        await updateProduct(selectedProduct.value.id, data)
        showToastMessage('Product updated successfully', 'success')
      } else {
        await createProduct(data)
        showToastMessage('Product created successfully', 'success')
      }
      closeModal()
      loadProducts()
    } catch (e) {
      showToastMessage(selectedProduct.value ? 'Failed to update product' : 'Failed to create product', 'error')
    }
  }

  function closeModal() {
    showModal.value = false
    selectedProduct.value = null
  }

  function closeDeleteModal() {
    showDeleteModal.value = false
    productToDelete.value = null
  }

  function showToastMessage(
    message: string,
    type: 'success' | 'error' | 'warning' | 'info' = 'info',
    title: string | null = null,
    color: NotificationColor | null = null
  ) {
    const title_ = title || capitalize(type)

    const colorMap = {
      success: 'green',
      error: 'red',
      warning: 'amber',
      info: 'blue',
    } as const

    const color_ = color || colorMap[type]

    toast.add({
      title: title_,
      description: message,
      color: color_,
      timeout: 5000,
    })
  }
</script>