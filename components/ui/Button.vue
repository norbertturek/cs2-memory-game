<template>
  <button
    :class="[
      baseClasses,
      sizeClasses,
      variantClasses,
      disabledClasses
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <Icon v-if="icon" :name="icon" :class="iconClasses" />
    <slot />
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

defineOptions({
  name: 'AppButton'
})

interface Props {
  icon?: string
  variant?: 'default' | 'primary' | 'success' | 'danger' | 'blue' | 'gradient-red' | 'gradient-blue'
  size?: 'sm' | 'md' | 'lg' | 'full'
  disabled?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  icon: '',
  variant: 'default',
  size: 'md',
  disabled: false,
  fullWidth: false
})

defineEmits<{
  (e: 'click'): void
}>()

const baseClasses = computed(() => [
  'rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-2',
  props.fullWidth ? 'w-full' : ''
])

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-2 text-sm'
    case 'lg':
      return 'px-4 py-3 text-base'
    case 'full':
      return 'w-full px-4 py-3 text-base'
    default:
      return 'px-3 py-2 text-sm'
  }
})

const variantClasses = computed(() => {
  if (props.disabled) {
    return 'bg-gray-600 text-gray-400 cursor-not-allowed'
  }
  
  switch (props.variant) {
    case 'primary':
      return 'bg-orange-600 hover:bg-orange-700 text-white'
    case 'success':
      return 'bg-green-600 hover:bg-green-700 text-white'
    case 'danger':
      return 'bg-red-600 hover:bg-red-700 text-white'
    case 'blue':
      return 'bg-blue-600 hover:bg-blue-700 text-white'
    case 'gradient-red':
      return 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white'
    case 'gradient-blue':
      return 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
    default:
      return 'bg-gray-700 hover:bg-gray-600 text-gray-300'
  }
})

const disabledClasses = computed(() => {
  return props.disabled ? 'opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-md' : ''
})

const iconClasses = computed(() => {
  switch (props.size) {
    case 'lg':
    case 'full':
      return 'text-lg'
    default:
      return 'text-sm'
  }
})
</script>

<style>

</style>