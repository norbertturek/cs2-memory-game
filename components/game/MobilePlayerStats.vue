<template>
  <AppCard class="w-full">
    <!-- Header Row: Player + Controls -->
    <div class="flex items-center justify-between mb-3">
      <div class="flex-1">
        <h3 class="text-lg font-semibold text-orange-400 mb-1">{{ playerName }}</h3>
        <div class="flex items-center gap-2 mb-2">
          <span class="px-2 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded text-xs font-medium">
            {{ difficulty === '2x2' ? '2x2 (TEST)' : difficulty }}
          </span>
          <div v-if="seed" class="flex items-center gap-1">
            <span class="text-xs text-blue-400 font-mono bg-gray-700/50 px-1.5 py-0.5 rounded">
              {{ seed.split('-')[1] || seed }}
            </span>
            <button 
              class="p-0.5 text-gray-400 hover:text-orange-400 transition-colors"
              title="Kopiuj seed"
              @click="copySeed">
              <Icon name="material-symbols:content-copy" class="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
      
      <!-- Mobile Controls -->
      <GameControls 
        layout="mobile"
        :audio-enabled="audioEnabled" 
        @toggle-audio="$emit('toggleAudio')" 
        @reset-game="$emit('resetGame')" 
        @reset-to-setup="$emit('resetToSetup')" />
    </div>
    
    <!-- Stats Row -->
    <div class="grid grid-cols-2 gap-4 pt-2 border-t border-gray-700/50">
      <div class="text-center">
        <div class="text-2xl font-bold text-blue-400 leading-none">{{ moves }}</div>
        <div class="text-xs text-gray-400 mt-1">Ruchy</div>
      </div>
      <div class="text-center">
        <div class="text-2xl font-bold text-green-400 leading-none">{{ formattedTime }}</div>
        <div class="text-xs text-gray-400 mt-1">Czas</div>
      </div>
    </div>
    
    <!-- Copy Tooltip -->
    <div 
      v-if="showCopyTooltip"
      class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-3 py-2 bg-green-600 text-white text-sm rounded-lg shadow-lg z-50 whitespace-nowrap">
      {{ copyTooltip }}
    </div>
  </AppCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppCard from '../ui/Card.vue'
import GameControls from './GameControls.vue'
import type { DifficultyLevel } from '../../types/game'

defineOptions({
  name: 'MobilePlayerStats'
})

interface Props {
  playerName: string
  difficulty: DifficultyLevel
  seed?: string
  moves: number
  formattedTime: string
  audioEnabled: boolean
}

const props = defineProps<Props>()

defineEmits<{
  toggleAudio: []
  resetGame: []
  resetToSetup: []
}>()

const showCopyTooltip = ref(false)
const copyTooltip = ref('')

const copySeed = async () => {
  if (!props.seed) return

  try {
    await navigator.clipboard.writeText(props.seed)
    showCopyTooltip.value = true
    copyTooltip.value = 'Seed skopiowany!'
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
