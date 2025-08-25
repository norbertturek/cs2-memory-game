<template>
  <div class="text-center mb-8">
    <h1 :class="[
      'text-4xl font-bold mb-2 bg-gradient-to-r bg-clip-text text-transparent',
      gradientClasses
    ]">
      {{ title }}
    </h1>
    <p :class="subtitleClasses">
      {{ subtitle }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

defineOptions({
  name: 'GameHeader'
})

interface Props {
  title?: string
  subtitle?: string
  variant?: 'default' | 'success' | 'warning'
}

const props = withDefaults(defineProps<Props>(), {
  title: 'CS2 Memory Game',
  subtitle: 'Dopasuj pary skinów z Counter-Strike 2',
  variant: 'default'
})

const gradientClasses = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'from-green-400 to-emerald-500'
    case 'warning':
      return 'from-yellow-400 to-orange-500'
    default:
      return 'from-orange-400 to-red-500'
  }
})

const subtitleClasses = computed(() => [
  'text-gray-300'
])
</script>

<style>

</style>
