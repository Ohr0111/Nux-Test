<template>
  <UModal v-model="isOpen">
    <UCard>
      <template #header>
        <div class="flex items-center gap-3">
          <div class="p-2 bg-red-100 rounded-full">
            <UIcon name="i-heroicons-exclamation-triangle" class="w-6 h-6 text-red-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900">{{ title || 'Confirm Action' }}</h3>
        </div>
      </template>

      <div class="space-y-3">
        <p class="text-gray-700 text-base">
          {{ message }}?
        </p>
        <div class="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
          <UIcon name="i-heroicons-exclamation-triangle" class="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <p class="text-sm text-yellow-800">
            This action cannot be undone. All data associated with this {{ itemType || 'item' }} will be permanently removed.
          </p>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton
            color="neutral"
            variant="ghost"
            :label="cancelLabel || 'Cancel'"
            @click="close"
          />
          <UButton
            color="red"
            :label="confirmLabel || 'Delete'"
            :loading="isLoading"
            @click="confirm"
          />
        </div>
      </template>
    </UCard>
  </UModal>
</template>

<script setup lang="ts">
  const props = defineProps<{
    title?: string
    message?: string
    itemName?: string
    itemType?: string
    confirmLabel?: string
    cancelLabel?: string
    isLoading?: boolean
    modelValue: boolean
  }>()

  const emit = defineEmits<{
    close: []
    confirm: []
    'update:modelValue': [value: boolean]
  }>()

  const isOpen = computed({
    get: () => props.modelValue,
    set: (value) => emit('update:modelValue', value),
  })

  function close() {
    isOpen.value = false
    emit('close')
  }

  function confirm() {
    emit('confirm')
  }
</script>