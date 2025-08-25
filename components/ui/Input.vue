<template>
  <div class="mb-6">
    <AppLabel v-if="label" :text="label" />
    <div class="relative">
      <input :value="modelValue" :type="type" :placeholder="placeholder" :disabled="disabled" :class="[
        baseClasses,
        sizeClasses,
        stateClasses,
        iconPadding
      ]" @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)" @keyup.enter="$emit('enter')"
        @focus="$emit('focus')" @blur="$emit('blur')">
      <div v-if="icon" :class="iconClasses">
        <Icon :name="icon" class="text-gray-400" />
      </div>
    </div>
    <p v-if="helpText" class="text-xs text-gray-400 mt-1">
      {{ helpText }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import AppLabel from './Label.vue'

defineOptions({
  name: 'AppInput'
})

interface Props {
  modelValue: string
  label?: string
  type?: 'text' | 'password' | 'email' | 'number'
  placeholder?: string
  helpText?: string
  icon?: string
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'error' | 'success'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  label: '',
  helpText: '',
  icon: '',
  disabled: false,
  size: 'md',
  variant: 'default'
})

defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'enter' | 'focus' | 'blur' | 'action'): void
}>()

const baseClasses = computed(() => [
  'w-full bg-gray-700 border rounded-lg text-white placeholder-gray-400',
  'focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200'
])

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-2 text-sm'
    case 'lg':
      return 'px-4 py-3 text-lg'
    default:
      return 'px-4 py-2 text-base'
  }
})

const stateClasses = computed(() => {
  if (props.disabled) {
    return 'border-gray-600 bg-gray-800 text-gray-500 cursor-not-allowed'
  }

  switch (props.variant) {
    case 'error':
      return 'border-red-500 focus:ring-red-500'
    case 'success':
      return 'border-green-500 focus:ring-green-500'
    default:
      return 'border-gray-600 focus:ring-orange-500'
  }
})

const iconPadding = computed(() => {
  if (props.icon) {
    return 'pl-10'
  }
  return ''
})

const iconClasses = computed(() => [
  'absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none flex items-center'
])
</script>

<style>

</style>