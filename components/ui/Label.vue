<template>
  <label 
    :for="htmlFor"
    :class="[
      baseClasses,
      sizeClasses,
      variantClasses
    ]">
    <Icon v-if="icon" :name="icon" :class="iconClasses" />
    <slot>{{ text }}</slot>
    <span v-if="required" class="text-red-400 ml-1">*</span>
  </label>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

defineOptions({
  name: 'AppLabel'
})

interface Props {
  text?: string
  htmlFor?: string
  icon?: string
  required?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'muted' | 'accent'
}

const props = withDefaults(defineProps<Props>(), {
  text: '',
  htmlFor: '',
  icon: '',
  required: false,
  size: 'md',
  variant: 'default'
})

const baseClasses = computed(() => [
  'block font-medium mb-2 flex items-center gap-2'
])

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'text-xs'
    case 'lg':
      return 'text-base'
    default:
      return 'text-sm'
  }
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'muted':
      return 'text-gray-400'
    case 'accent':
      return 'text-orange-400'
    default:
      return 'text-gray-300'
  }
})

const iconClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'text-xs'
    case 'lg':
      return 'text-base'
    default:
      return 'text-sm'
  }
})
</script>

<style>

</style>