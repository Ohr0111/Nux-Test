<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
      <div class="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white z-10 rounded-t-2xl">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-gray-900">
            {{ isEditing ? 'Edit Product' : 'New Product' }}
          </h2>
        </div>
        <button
          @click="$emit('close')"
          class="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg p-2 transition-colors"
          type="button"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="p-6 space-y-5">
        <div>
          <label for="name" class="block text-sm font-semibold text-gray-700 mb-1.5">
            Product Name <span class="text-red-500">*</span>
          </label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            placeholder="Enter product name..."
            class="w-full border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        <div>
          <label for="description" class="block text-sm font-semibold text-gray-700 mb-1.5">
            Description
          </label>
          <textarea
            id="description"
            v-model="form.description"
            rows="4"
            placeholder="Enter product description..."
            class="w-full border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label for="price" class="block text-sm font-semibold text-gray-700 mb-1.5">
              Price <span class="text-red-500">*</span>
            </label>
            <div class="flex items-center gap-2">
              <input
                id="price"
                v-model.number="form.price"
                type="number"
                step="any"
                min="0.01"
                required
                placeholder="0.01"
                class="w-full border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>
          <div>
            <label for="stock" class="block text-sm font-semibold text-gray-700 mb-1.5">
              Stock <span class="text-red-500">*</span>
            </label>
            <input
              id="stock"
              v-model.number="form.stock"
              type="number"
              min="0"
              required
              placeholder="0"
              class="w-full border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
        </div>

        <div>
          <label for="category" class="block text-sm font-semibold text-gray-700 mb-1.5">
            Category <span class="text-red-500">*</span>
          </label>
          <input
            id="category"
            v-model="form.category"
            type="text"
            required
            placeholder="Enter category..."
            class="w-full border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Product Image</label>
          <div class="flex items-center gap-4">
            <div class="w-24 h-24 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center overflow-hidden bg-gray-50">
              <img
                v-if="imagePreview"
                :src="imagePreview"
                alt="Preview"
                class="w-full h-full object-cover"
              />
              <svg v-else class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="flex-1">
              <label class="w-full cursor-pointer">
                <div class="w-full border-2 border-dashed border-gray-300 rounded-xl px-4 py-4 text-center hover:bg-gray-50 transition-colors">
                  <svg class="w-6 h-6 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span class="text-sm text-gray-600">Click to upload image</span>
                  <span class="text-xs text-gray-400 block">or drag and drop</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="handleFileUpload"
                />
              </label>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <input
            id="isPublic"
            v-model="form.isPublic"
            type="checkbox"
            class="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
          />
          <label for="isPublic" class="text-sm font-medium text-gray-700 cursor-pointer">
            Make this product public
          </label>
        </div>

        <div class="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            @click="$emit('close')"
            class="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="isLoading || isSuccess"
            :class="[
              'px-6 py-2.5 text-sm font-medium text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2',
              isSuccess ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
            ]"
          >
            <svg
              v-if="isLoading"
              class="w-4 h-4 animate-spin"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span v-if="isLoading">Saving...</span>
            <span v-else-if="isSuccess">{{ isEditing ? 'Updated!' : 'Created!' }}</span>
            <span v-else>{{ isEditing ? 'Update Product' : 'Create Product' }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { IProduct, IProductBase } from '~/types/products'

  const props = defineProps<{
    product?: IProduct | null
    isLoading?: boolean
  }>()

  const emit = defineEmits<{
    close: []
    save: [data: IProductBase]
  }>()

  const isEditing = computed(() => !!props.product)
  const imagePreview = ref<string | null>(null)
  const isSuccess = ref(false)

  const form = reactive<IProductBase>({
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: '',
    imageUrl: '',
    isPublic: true,
  })

  watch(
    () => props.product,
    (newProduct) => {
      if (newProduct) {
        form.name = newProduct.name
        form.description = newProduct.description || ''
        form.price = newProduct.price
        form.stock = newProduct.stock
        form.category = newProduct.category
        form.imageUrl = newProduct.imageUrl || ''
        form.isPublic = newProduct.isPublic
        imagePreview.value = newProduct.imageUrl || null
      } else {
        resetForm()
      }
      isSuccess.value = false
    },
    { immediate: true }
  )

  function resetForm() {
    form.name = ''
    form.description = ''
    form.price = 0
    form.stock = 0
    form.category = ''
    form.imageUrl = ''
    form.isPublic = true
    imagePreview.value = null
    isSuccess.value = false
  }

  function handleFileUpload(event: Event) {
    const input = event.target as HTMLInputElement
    if (input.files && input.files[0]) {
      const file = input.files[0]
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        imagePreview.value = result
        form.imageUrl = result
      }
      reader.readAsDataURL(file)
    }
  }

  function handleSubmit() {
    isSuccess.value = false
    const data = { ...form }
    if (!data.imageUrl || data.imageUrl.trim() === '') {
      data.imageUrl = null as any
    }
    emit('save', data)
    isSuccess.value = true
  }
</script>