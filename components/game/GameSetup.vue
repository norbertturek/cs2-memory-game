<template>
  <div class="max-w-md mx-auto px-4 sm:px-6">
    <AppCard padding="lg" class="mb-6">
      <!-- Name Input -->
      <AppInput 
        v-model="playerName" 
        label="Podaj swoje imię:" 
        placeholder="Wpisz swoje imię..."
        icon="material-symbols:person" 
        @enter="handleStartGame" />

      <!-- Seed Input -->
      <AppInput 
        v-model="gameSeed" 
        label="Seed (opcjonalny):"
        placeholder="Wpisz seed lub zostaw puste dla losowego..."
        help-text="Użyj tego samego seed'a aby odtworzyć identyczny układ kafelków" 
        icon="material-symbols:casino"
        @enter="handleStartGame" />

      <!-- Difficulty Selection -->
      <div class="mb-6">
        <AppLabel :text="isDifficultyDisabled ? 'Poziom trudności (z seed\'a):' : 'Wybierz poziom trudności:'" />
        <div class="grid grid-cols-2 gap-3 sm:gap-2">
          <AppButton 
            v-for="difficulty in difficulties" 
            :key="difficulty"
            :variant="effectiveDifficulty === difficulty ? 'primary' : 'default'"
            :disabled="isDifficultyDisabled"
            size="lg"
            :class="`min-h-[${UI_CONFIG.BUTTON_HEIGHTS.DESKTOP_STANDARD}px] text-base font-medium`"
            @click="!isDifficultyDisabled && (selectedDifficulty = difficulty)">
            {{ difficulty }}
          </AppButton>
        </div>
        <p v-if="isDifficultyDisabled" class="text-xs text-gray-400 mt-2">
          Poziom trudności został automatycznie ustawiony na podstawie seed'a
        </p>
        <p v-else-if="gameSeed.trim() && !seedParsedDifficulty" class="text-xs text-red-400 mt-2">
          Nieprawidłowy format seed'a. Użyj formatu: poziom-wartość (np. 4x4-123456)
        </p>
      </div>

      <!-- Start Button -->
      <AppButton 
        :disabled="!isFormValid"
        :variant="isFormValid ? 'success' : 'default'" 
        size="full"
        icon="material-symbols:play-arrow"
        :class="`min-h-[${UI_CONFIG.BUTTON_HEIGHTS.LARGE}px] text-lg font-semibold mt-2`" 
        @click="handleStartGame">
        Rozpocznij Grę
      </AppButton>
    </AppCard>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AppButton from '../ui/Button.vue'
import AppInput from '../ui/Input.vue'
import AppLabel from '../ui/Label.vue'
import AppCard from '../ui/Card.vue'
import { UI_CONFIG } from '../../config/ui'
import type { DifficultyLevel } from '../../types/game'
import { useMemoryGame } from '../../composables/useMemoryGame'

defineOptions({
  name: 'GameSetup'
})

interface Props {
  difficulties?: DifficultyLevel[]
}

const _props = withDefaults(defineProps<Props>(), {
  difficulties: () => ['4x4', '4x5', '4x6']
})

const emit = defineEmits<{
  startGame: [config: GameSetupConfig]
}>()

interface GameSetupConfig {
  playerName: string
  difficulty: DifficultyLevel
  seed?: string
}

const { parseSeed } = useMemoryGame()

// Form state
const playerName = ref('')
const selectedDifficulty = ref<DifficultyLevel>('4x4')
const gameSeed = ref('')
const seedParsedDifficulty = ref<DifficultyLevel | null>(null)

// Computed properties
const isFormValid = computed(() => 
  playerName.value.trim() && (seedParsedDifficulty.value || selectedDifficulty.value)
)

const isDifficultyDisabled = computed(() => {
  return gameSeed.value.trim() !== '' && seedParsedDifficulty.value !== null
})

const effectiveDifficulty = computed(() => {
  return seedParsedDifficulty.value || selectedDifficulty.value
})

// Watch for seed changes to parse difficulty
watch(gameSeed, (newSeed) => {
  if (newSeed.trim()) {
    const parsed = parseSeed(newSeed.trim())
    if (parsed) {
      seedParsedDifficulty.value = parsed.difficulty
      selectedDifficulty.value = parsed.difficulty
    } else {
      seedParsedDifficulty.value = null
    }
  } else {
    seedParsedDifficulty.value = null
  }
})

// Load saved player name on mount
onMounted(() => {
  const savedName = localStorage.getItem('cs2-memory-player-name')
  if (savedName) {
    playerName.value = savedName
  }
})

// Methods
const handleStartGame = () => {
  if (!isFormValid.value) return

  const config: GameSetupConfig = {
    playerName: playerName.value.trim(),
    difficulty: effectiveDifficulty.value,
    seed: gameSeed.value.trim() || undefined
  }

  // Save player name
  localStorage.setItem('cs2-memory-player-name', config.playerName)

  emit('startGame', config)
}
</script>

<style>

</style>
