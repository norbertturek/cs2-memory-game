<template>
  <AppCard padding="lg" class="mb-6">
    <div class="text-center mb-4">
      <p class="text-lg text-gray-300">
        Gracz: <span class="text-orange-400 font-semibold">{{ playerName }}</span>
      </p>
    </div>

    <div class="space-y-2">
      <div class="flex items-center justify-center gap-2">
        <span class="text-sm text-gray-300">Poziom:</span>
        <span class="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg text-sm font-medium shadow-md">
          {{ displayDifficulty }}
        </span>
      </div>
      
      <div class="text-center">
        <span class="text-xs text-gray-400">Seed:</span>
        <div class="relative flex items-center justify-center mt-1">
          <div class="text-sm text-blue-400 font-mono bg-gray-700 px-2 py-1 rounded break-all">
            {{ props.seed || 'Brak' }}
          </div>
          <button 
            v-if="props.seed" 
            class="ml-2 p-1 text-gray-400 hover:text-orange-400 transition-colors flex-shrink-0"
            title="Kopiuj seed"
            @click="copyCurrentSeed">
            <Icon name="material-symbols:content-copy" class="w-3 h-3" />
          </button>
          
          <!-- Copy Tooltip -->
          <div 
            v-if="showCopyTooltip"
            class="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 bg-green-600 text-white text-sm rounded-lg shadow-lg z-50 whitespace-nowrap">
            {{ copyTooltip }}
            <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-green-600" />
          </div>
        </div>
      </div>
    </div>
  </AppCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AppCard from '../ui/Card.vue'
import type { DifficultyLevel } from '../../types/game'

defineOptions({
  name: 'PlayerInfo'
})

interface Props {
  playerName: string
  difficulty: DifficultyLevel
  seed?: string
}

const props = defineProps<Props>()

const showCopyTooltip = ref(false)
const copyTooltip = ref('')

const displayDifficulty = computed(() => 
  props.difficulty === '2x2' ? '2x2 (TEST)' : props.difficulty
)

const copyCurrentSeed = async () => {
  if (!props.seed) return

  try {
    await navigator.clipboard.writeText(props.seed)
    showCopyTooltip.value = true
    copyTooltip.value = 'Seed skopiowany do schowka!'
    setTimeout(() => {
      showCopyTooltip.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy seed to clipboard:', err)
    showCopyTooltip.value = true
    copyTooltip.value = 'Błąd kopiowania!'
    setTimeout(() => {
      showCopyTooltip.value = false
    }, 2000)
  }
}
</script>

<style>

</style>
