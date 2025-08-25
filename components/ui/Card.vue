<template>
  <div :class="[
    baseClasses,
    sizeClasses,
    variantClasses
  ]">
    <div v-if="title" :class="titleClasses">
      {{ title }}
    </div>
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

defineOptions({
  name: 'AppCard'
})

interface Props {
  title?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'glass' | 'solid'
  padding?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  size: 'md',
  variant: 'glass',
  padding: 'md'
})

const baseClasses = computed(() => [
  'rounded-xl border shadow-lg',
  paddingClasses.value
])

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'text-sm'
    case 'lg':
      return 'text-lg'
    default:
      return 'text-base'
  }
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'solid':
      return 'bg-gray-800 border-gray-600'
    case 'default':
      return 'bg-gray-800 border-gray-600'
    default:
      return 'bg-gray-800/80 backdrop-blur-sm border-gray-600/50'
  }
})

const paddingClasses = computed(() => {
  switch (props.padding) {
    case 'sm':
      return 'p-3'
    case 'lg':
      return 'p-6'
    default:
      return 'p-4'
  }
})

const titleClasses = computed(() => [
  'font-semibold text-white mb-4 text-center'
])
</script>

<style>

</style>