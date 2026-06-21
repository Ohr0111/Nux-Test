<template>
  <nav class="flex items-center flex-wrap justify-between p-4 border-t border-gray-200 bg-white" aria-label="Table navigation">
    <span class="text-sm font-normal text-gray-700 mb-2 sm:mb-0 block w-full sm:inline sm:w-auto">
      Showing
      <span class="font-semibold text-gray-900">{{ startItem }}</span>
      -
      <span class="font-semibold text-gray-900">{{ endItem }}</span>
      of
      <span class="font-semibold text-gray-900">{{ total }}</span>
    </span>
    <ul class="flex items-center -space-x-px text-sm">
      <li>
        <button
          @click="emit('pageChange', page - 1)"
          :disabled="page <= 1"
          class="flex items-center justify-center px-3 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          Previous
        </button>
      </li>
      <li>
        <button
          @click="emit('pageChange', 1)"
          :class="[
            'flex items-center justify-center w-9 h-9 text-sm font-medium border border-gray-300 transition-colors',
            page === 1 ? 'text-blue-600 bg-blue-50 border-blue-300' : 'text-gray-700 bg-white hover:bg-gray-100 hover:text-gray-900'
          ]"
        >
          1
        </button>
      </li>
      <li v-if="page > 3">
        <span class="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300">
          ...
        </span>
      </li>
      <li v-for="p in displayedPages" :key="p">
        <button
          v-if="p !== 1 && p !== totalPages"
          @click="emit('pageChange', p)"
          :class="[
            'flex items-center justify-center w-9 h-9 text-sm font-medium border border-gray-300 transition-colors',
            page === p ? 'text-blue-600 bg-blue-50 border-blue-300' : 'text-gray-700 bg-white hover:bg-gray-100 hover:text-gray-900'
          ]"
        >
          {{ p }}
        </button>
      </li>
      <li v-if="page < totalPages - 2">
        <span class="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300">
          ...
        </span>
      </li>
      <li v-if="totalPages > 1">
        <button
          @click="emit('pageChange', totalPages)"
          :class="[
            'flex items-center justify-center w-9 h-9 text-sm font-medium border border-gray-300 transition-colors',
            page === totalPages ? 'text-blue-600 bg-blue-50 border-blue-300' : 'text-gray-700 bg-white hover:bg-gray-100 hover:text-gray-900'
          ]"
        >
          {{ totalPages }}
        </button>
      </li>
      <li>
        <button
          @click="emit('pageChange', page + 1)"
          :disabled="page >= totalPages"
          class="flex items-center justify-center px-3 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
  const props = defineProps<{
    page: number
    totalPages: number
    total: number
    itemsPerPage?: number
  }>()

  const emit = defineEmits<{
    pageChange: [page: number]
  }>()

  const startItem = computed(() => {
    return props.total > 0 ? (props.page - 1) * (props.itemsPerPage || 10) + 1 : 0
  })

  const endItem = computed(() => {
    return Math.min(props.page * (props.itemsPerPage || 10), props.total)
  })

  const displayedPages = computed(() => {
    const pages = []
    const total = props.totalPages
    const current = props.page

    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++)
      pages.push(i)

    return pages
  })
</script>