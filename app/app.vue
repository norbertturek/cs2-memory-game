<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white flex flex-col justify-center py-8">

    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold mb-2 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
        CS2 Memory Game
      </h1>
      <p class="text-gray-300">Dopasuj pary skinów z Counter-Strike 2</p>
    </div>

    <div v-if="!gameStarted" class="max-w-md mx-auto px-4">
      <div class="bg-gray-800 rounded-lg p-4 sm:p-6 mb-6">
        <!-- Name Input -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-300 mb-2">
            Podaj swoje imię:
          </label>
          <input 
            v-model="playerName" 
            type="text" 
            placeholder="Wpisz swoje imię..."
            class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            @keyup.enter="startGame">
        </div>

        <!-- Seed Input -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-300 mb-2">
            Seed (opcjonalny):
          </label>
          <div class="relative">
            <input 
              v-model="gameSeed" 
              type="text" 
              placeholder="Wpisz seed lub zostaw puste dla losowego..."
              class="w-full px-4 py-2 pr-12 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              @keyup.enter="startGame">
            <button 
              v-if="gameSeed.trim()"
              @click="copySeedToClipboard"
              class="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-gray-400 hover:text-white transition-colors duration-200 rounded"
              :title="'Kopiuj seed do schowka'">
              <Icon name="material-symbols:content-copy" class="text-lg" />
            </button>
          </div>
          <p class="text-xs text-gray-400 mt-1">Użyj tego samego seed'a aby odtworzyć identyczny układ kafelków</p>
        </div>

        <!-- Difficulty Selection -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-300 mb-2">
            Wybierz poziom trudności:
          </label>
          <div class="grid grid-cols-2 gap-2">
            <button v-for="difficulty in difficulties" :key="difficulty"
              class="px-3 py-2 rounded text-sm font-medium transition-all" :class="selectedDifficulty === difficulty
                ? 'bg-orange-600 text-white'
                : 'bg-gray-700 hover:bg-gray-600 text-gray-300'" @click="selectedDifficulty = difficulty">
              {{ difficulty === '2x2' ? '2x2 (TEST)' : difficulty }}
            </button>
          </div>
        </div>

        <!-- Start Button -->
        <button :disabled="!playerName.trim() || !selectedDifficulty"
          class="w-full px-4 py-3 rounded-lg font-medium transition-all" :class="playerName.trim() && selectedDifficulty
            ? 'bg-green-600 hover:bg-green-700 text-white'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'" @click="startGame">
          Rozpocznij Grę
        </button>
      </div>
    </div>

    <div v-else>
      <div class="flex flex-col lg:flex-row mx-auto container max-w-7xl px-4">
        <!-- Mobile Stats - Top -->
        <div class="lg:hidden mb-4">
          <div class="grid grid-cols-2 gap-4">
            <!-- Player Info -->
            <div class="bg-gray-800/80 backdrop-blur-sm rounded-xl p-4 border border-gray-600/50 shadow-lg">
              <div class="text-center">
                <p class="text-sm text-gray-300 mb-1">
                  <span class="text-orange-400 font-semibold">{{ playerName }}</span>
                </p>
                <div class="text-xs text-gray-400">{{ gameState.difficulty === '2x2' ? '2x2 (TEST)' : gameState.difficulty }}</div>
              </div>
            </div>
            <!-- Game Stats -->
            <div class="bg-gray-800/80 backdrop-blur-sm rounded-xl p-4 border border-gray-600/50 shadow-lg">
              <div class="text-center">
                <div class="text-lg font-bold text-blue-400">{{ gameState.moves }}</div>
                <div class="text-xs text-gray-300">Ruchy</div>
                <div class="text-sm font-bold text-green-400">{{ formatTime(gameState.elapsedTime) }}</div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Desktop Left Sidebar -->
        <div class="hidden lg:flex lg:w-2/4 relative justify-end">
          <div class="sticky top-4 h-fit mr-6">
            <!-- Player Info Card -->
            <div class="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-600/50 shadow-lg mb-6">
              <div class="text-center mb-4">
                <p class="text-lg text-gray-300">
                  Gracz: <span class="text-orange-400 font-semibold">{{ playerName }}</span>
                </p>
              </div>

              <div class="space-y-2">
                <div class="flex items-center justify-center gap-2">
                  <span class="text-sm text-gray-300">Poziom:</span>
                  <span
                    class="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg text-sm font-medium shadow-md">
                    {{ gameState.difficulty === '2x2' ? '2x2 (TEST)' : gameState.difficulty }}
                  </span>
                </div>
                <div class="text-center">
                  <span class="text-xs text-gray-400">Seed:</span>
                  <div class="relative">
                    <div class="text-sm text-blue-400 font-mono bg-gray-700 px-2 py-1 rounded mt-1 break-all pr-8">
                      {{ gameState.seed || 'Brak' }}
                    </div>
                    <button 
                      v-if="gameState.seed"
                      @click="copyCurrentSeedToClipboard"
                      class="absolute right-1 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-blue-400 transition-colors duration-200 rounded"
                      :title="'Kopiuj seed do schowka'">
                      <Icon name="material-symbols:content-copy" class="text-xs" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
            <!-- Game Stats Card -->
            <div class="bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-600/50 shadow-lg mb-6">
              <h3 class="text-lg font-semibold text-white mb-4 text-center">Statystyki</h3>
              <div class="space-y-4">
                <!-- Moves Counter -->
                <div>
                  <div class="text-sm text-gray-300">Liczba ruchów</div>
                  <div class="text-2xl font-bold text-blue-400">{{ gameState.moves }}</div>
                </div>

                <!-- Timer -->
                <div class="text-sm text-gray-300">Czas</div>
                <div class="text-2xl font-bold text-green-400">{{ formatTime(gameState.elapsedTime) }}</div>

              </div>
            </div>
          </div>
        </div>
        
        <!-- Game Board -->
        <div class="flex flex-col w-full lg:w-auto relative">

          <GameBoard :tiles="gameState.tiles" :difficulty="gameState.difficulty" @flip="flipTile" />

          <!-- Game Complete Message - Centered Overlay -->
          <div v-if="gameState.isGameComplete" class="absolute inset-0 flex items-center justify-center z-50">
            <div
              class="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm rounded-xl p-8 border border-yellow-500/30 shadow-2xl max-w-md mx-4">
              <div class="text-center">
                <div class="text-3xl font-bold text-yellow-400 mb-4 flex items-center justify-center gap-3">
                  <Icon name="noto:party-popper" class="text-3xl" />
                  Gratulacje!
                </div>
                <div class="text-base text-gray-200 leading-relaxed">
                  Ukończyłeś grę w <span class="font-semibold text-blue-400">{{ gameState.moves }}</span> ruchach<br>
                  w czasie <span class="font-semibold text-green-400">{{ formatTime(gameState.elapsedTime) }}</span>!
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Desktop Right Sidebar -->
        <div class="hidden lg:flex lg:w-2/4">
          <div class="sticky top-4 h-fit ml-6">
            <!-- Action Buttons -->
            <div class="space-y-3">
              <!-- Sound Toggle Button -->
              <button @click="toggleAudio"
                class="w-full px-4 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-2"
                :title="audioEnabled ? 'Wyłącz dźwięk' : 'Włącz dźwięk'">
                <svg v-if="audioEnabled" class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.816L4.846 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.846l3.537-3.816a1 1 0 011.617.816zM16 8a2 2 0 11-4 0 2 2 0 014 0zm-2 6a4 4 0 100-8 4 4 0 000 8z"
                    clip-rule="evenodd" />
                </svg>
                <svg v-else class="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.816L4.846 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.846l3.537-3.816a1 1 0 011.617.816zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z"
                    clip-rule="evenodd" />
                </svg>
                {{ audioEnabled ? 'Wyłącz dźwięk' : 'Włącz dźwięk' }}
              </button>
              
              <button
                class="w-full px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-2"
                @click="() => resetGame()">
                <Icon name="material-symbols:refresh" class="text-lg" />
                Nowa Gra
              </button>

              <button
                class="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-2"
                @click="resetToSetup">
                <Icon name="material-symbols:settings" class="text-lg" />
                Zmień Poziom
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Controls - Bottom -->
      <div class="lg:hidden mt-4">
        <div class="grid grid-cols-2 gap-3 mb-4">
          <button
            class="px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-2"
            @click="() => resetGame()">
            <Icon name="material-symbols:refresh" class="text-lg" />
            Nowa Gra
          </button>
          <button
            class="px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-2"
            @click="resetToSetup">
            <Icon name="material-symbols:settings" class="text-lg" />
            Zmień Poziom
          </button>
        </div>
      </div>

      <!-- Progress Bar at Bottom -->
      <div class="flex mx-auto py-4 lg:py-8">
        <div class="mb-2 mx-auto max-w-md w-full px-4">
          <div class="w-full bg-gray-700 rounded-full h-3 lg:h-4">
            <div class="bg-gradient-to-r from-purple-500 to-blue-500 h-3 lg:h-4 rounded-full transition-all duration-300"
              :style="{ width: `${getProgress()}%` }" />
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
import { ref, onMounted, nextTick } from 'vue'
import GameBoard from '../components/GameBoard.vue'
import { useMemoryGame, type DifficultyLevel } from '../composables/useMemoryGame'
import { useAudio } from '../composables/useAudio'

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

const difficulties: DifficultyLevel[] = ['2x2', '4x4', '4x5', '4x6']

// Game setup state
const gameStarted = ref(false)
const playerName = ref('')
const selectedDifficulty = ref<DifficultyLevel>('4x4')
const gameSeed = ref('')
const gameSection = ref<HTMLElement>()

// Load player name and check for saved game state
onMounted(() => {
  const savedName = localStorage.getItem('cs2-memory-player-name')
  if (savedName) {
    playerName.value = savedName
  }
  
  // Try to restore saved game state
  const wasRestored = restoreGameState()
  if (wasRestored) {
    gameStarted.value = true
  }
})

// Watch for game completion to save to history
watch(() => gameState.value.isGameComplete, (isComplete) => {
  if (isComplete && playerName.value.trim()) {
    saveGameToHistory(playerName.value.trim())
  }
})

const startGame = async () => {
  if (!playerName.value.trim() || !selectedDifficulty.value) return

  // Save player name to localStorage
  localStorage.setItem('cs2-memory-player-name', playerName.value.trim())

  // Initialize game with selected difficulty and seed
  const seedToUse = gameSeed.value.trim() || undefined
  initializeGame(selectedDifficulty.value, seedToUse)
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
  selectedDifficulty.value = '4x4'
  gameSeed.value = ''
  // Keep player name for convenience
}

const copySeedToClipboard = async () => {
  if (!gameSeed.value.trim()) return
  
  try {
    await navigator.clipboard.writeText(gameSeed.value.trim())
    // You could add a toast notification here if desired
  } catch (err) {
    console.error('Failed to copy seed to clipboard:', err)
  }
}

const copyCurrentSeedToClipboard = async () => {
  if (!gameState.value.seed) return
  
  try {
    await navigator.clipboard.writeText(gameState.value.seed)
    // You could add a toast notification here if desired
  } catch (err) {
    console.error('Failed to copy seed to clipboard:', err)
  }
}
</script>
