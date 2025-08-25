<template>
  <div :class="containerClasses">
    <div :class="labelClasses">
      {{ label }}
    </div>
    <div :class="valueClasses">
      {{ value }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

defineOptions({
  name: 'StatItem'
})

interface Props {
  label: string
  value: string | number
  variant?: 'default' | 'primary' | 'success' | 'warning'
  size?: 'sm' | 'md' | 'lg'
  layout?: 'vertical' | 'horizontal'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md',
  layout: 'vertical'
})

const containerClasses = computed(() => {
  const base = props.layout === 'horizontal' 
    ? 'flex items-center justify-between' 
    : 'text-center'
  
  return [base, spacingClasses.value]
})

const labelClasses = computed(() => [
  'text-gray-300',
  labelSizeClasses.value
])

const valueClasses = computed(() => [
  'font-bold',
  valueSizeClasses.value,
  variantClasses.value
])

const spacingClasses = computed(() => {
  if (props.layout === 'horizontal') {
    return ''
  }
  
  switch (props.size) {
    case 'sm':
      return 'space-y-1'
    case 'lg':
      return 'space-y-3'
    default:
      return 'space-y-2'
  }
})

const labelSizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'text-xs'
    case 'lg':
      return 'text-base'
    default:
      return 'text-sm'
  }
})

const valueSizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'text-lg'
    case 'lg':
      return 'text-3xl'
    default:
      return 'text-2xl'
  }
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'text-blue-400'
    case 'success':
      return 'text-green-400'
    case 'warning':
      return 'text-yellow-400'
    default:
      return 'text-white'
  }
})
</script>

<style>

</style>
