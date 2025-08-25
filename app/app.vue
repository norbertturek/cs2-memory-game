<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white flex flex-col justify-center py-4 sm:py-8">

    <GameHeader />

    <GameSetup v-if="!gameStarted" :difficulties="difficulties" @start-game="handleStartGame" />

    <div v-else>
      <div class="flex flex-col lg:flex-row mx-auto container max-w-7xl px-1 sm:px-4">
        <!-- Mobile Stats - Top -->
        <div class="lg:hidden mb-3 sm:mb-4">
          <MobilePlayerStats
            :player-name="currentPlayerName"
            :difficulty="gameState.difficulty"
            :seed="gameState.seed"
            :moves="gameState.moves"
            :formatted-time="formatTime(gameState.elapsedTime)"
            :audio-enabled="audioEnabled"
            @toggle-audio="toggleAudio"
            @reset-game="resetGame"
            @reset-to-setup="resetToSetup" />
        </div>

        <!-- Desktop Left Sidebar -->
        <div class="hidden lg:flex lg:w-2/4 relative justify-end">
          <div class="sticky top-4 h-fit mr-6">
            <PlayerInfo 
              :player-name="currentPlayerName" 
              :difficulty="gameState.difficulty" 
              :seed="gameState.seed" />
            
            <!-- Game Stats Card -->
            <AppCard title="Statystyki" padding="lg" class="mb-6">
              <div class="space-y-4">
                <StatItem label="Liczba ruchów" :value="gameState.moves" variant="primary" />
                <StatItem label="Czas" :value="formatTime(gameState.elapsedTime)" variant="success" />
              </div>
            </AppCard>
          </div>
        </div>

        <!-- Game Board -->
        <div class="flex flex-col w-full lg:w-auto relative">

          <GameBoard :tiles="gameState.tiles" :difficulty="gameState.difficulty" @flip="flipTile" />

          <!-- Game Complete Message - Centered Overlay -->
          <GameComplete 
            v-if="gameState.isGameComplete" 
            :moves="gameState.moves" 
            :formatted-time="formatTime(gameState.elapsedTime)" />
        </div>

        <!-- Desktop Right Sidebar -->
        <div class="hidden lg:flex lg:w-2/4 relative justify-start">
          <div class="sticky top-4 h-fit ml-6">
            <GameControls 
              :audio-enabled="audioEnabled" 
              @toggle-audio="toggleAudio" 
              @reset-game="resetGame" 
              @reset-to-setup="resetToSetup" />
          </div>
        </div>
      </div>

      <!-- Mobile Controls - Bottom (Hidden) -->
      <!-- Controls moved to top stats area for better UX -->

      <!-- Progress Bar at Bottom -->
      <div class="flex mx-auto py-3 sm:py-4 lg:py-8">
        <div class="mb-2 mx-auto max-w-md w-full px-2 sm:px-4">
          <div :class="`w-full bg-gray-700 rounded-full h-[${UI_CONFIG.PROGRESS_BAR.MOBILE_HEIGHT}px] lg:h-[${UI_CONFIG.PROGRESS_BAR.DESKTOP_HEIGHT}px]`">
            <div
              :class="`bg-gradient-to-r from-purple-500 to-blue-500 h-[${UI_CONFIG.PROGRESS_BAR.MOBILE_HEIGHT}px] lg:h-[${UI_CONFIG.PROGRESS_BAR.DESKTOP_HEIGHT}px] rounded-full transition-all`"
              :style="{ width: `${getProgress()}%`, transitionDuration: `${UI_CONFIG.ANIMATIONS.TRANSITION_DURATION}ms` }" />
          </div>
          <div class="text-xs lg:text-sm text-gray-400 mt-2 text-center">
            Postęp: {{ getProgress() }}% ({{ gameState.matchedPairs }} / {{ gameState.totalPairs }} par
            dopasowanych)
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, nextTick } from 'vue'
import GameBoard from '../components/GameBoard.vue'
import GameHeader from '../components/GameHeader.vue'
import GameSetup from '../components/game/GameSetup.vue'
import GameControls from '../components/game/GameControls.vue'
import PlayerInfo from '../components/game/PlayerInfo.vue'
import GameComplete from '../components/game/GameComplete.vue'
import MobilePlayerStats from '../components/game/MobilePlayerStats.vue'
import AppCard from '../components/ui/Card.vue'
import StatItem from '../components/ui/StatItem.vue'
import { useMemoryGame } from '../composables/useMemoryGame'
import { useAudio } from '../composables/useAudio'
import { UI_CONFIG } from '../config/ui'
import type { DifficultyLevel } from '../types/game'

const {
  gameState,
  initializeGame,
  flipTile,
  formatTime,
  getProgress,
  resetGame,
  restoreGameState,
  clearSavedState,
  saveGameToHistory
} = useMemoryGame()

const { audioEnabled, toggleAudio } = useAudio()

const difficulties: DifficultyLevel[] = ['4x4', '4x5', '4x6']

// Game setup state
const gameStarted = ref(false)
const currentPlayerName = ref('')
const gameSection = ref<HTMLElement>()

// Load saved game state on mount
onMounted(() => {
  // Try to restore saved game state
  const wasRestored = restoreGameState()
  if (wasRestored) {
    gameStarted.value = true
    // Get player name from game state if available
    const savedName = localStorage.getItem('cs2-memory-player-name')
    if (savedName) {
      currentPlayerName.value = savedName
    }
  }
})

// Watch for game completion to save to history
watch(() => gameState.value.isGameComplete, (isComplete) => {
  if (isComplete && currentPlayerName.value.trim()) {
    saveGameToHistory(currentPlayerName.value.trim())
  }
})

interface GameSetupConfig {
  playerName: string
  difficulty: DifficultyLevel
  seed?: string
}

const handleStartGame = async (config: GameSetupConfig) => {
  // Store player name
  currentPlayerName.value = config.playerName
  
  // Initialize game with selected difficulty and seed
  initializeGame(config.difficulty, config.seed)
  gameStarted.value = true

  // Scroll to game section after DOM update
  await nextTick()
  if (gameSection.value) {
    gameSection.value.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}

const resetToSetup = () => {
  clearSavedState()
  gameStarted.value = false
  // Keep player name for convenience
}


</script>
