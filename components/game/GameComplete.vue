<template>
  <div class="absolute inset-0 flex items-center justify-center z-50">
    <AppCard 
      variant="glass" 
      padding="lg" 
      class="max-w-md mx-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm border-yellow-500/30 shadow-2xl">
      <div class="text-center">
        <div class="text-3xl font-bold text-yellow-400 mb-4 flex items-center justify-center gap-3">
          <Icon name="noto:party-popper" class="text-3xl" />
          Gratulacje!
        </div>
        <div class="text-base text-gray-200 leading-relaxed">
          Ukończyłeś grę w <span class="font-semibold text-blue-400">{{ moves }}</span> ruchach<br>
          w czasie <span class="font-semibold text-green-400">{{ formattedTime }}</span>!
        </div>
      </div>
    </AppCard>
  </div>
</template>

<script setup lang="ts">
import AppCard from '../ui/Card.vue'

defineOptions({
  name: 'GameComplete'
})

interface Props {
  moves: number
  formattedTime: string
}

defineProps<Props>()
</script>

<style>

</style>
