<template>
  <div class="game-board">
    <div 
      class="game-grid" 
      :style="{
        display: 'grid',
        gap: gridGap,
        width: gridWidth,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        gridTemplateColumns: `repeat(${cols}, 1fr)`
      }"
    >
      <GameTile v-for="tile in tiles" :key="tile.id" :tile="tile" @flip="$emit('flip', $event)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import GameTile from './GameTile.vue'
import type { GameTile as GameTileType, DifficultyLevel } from '../composables/useMemoryGame'

interface Props {
  tiles: GameTileType[]
  difficulty: DifficultyLevel
}

const props = defineProps<Props>()
defineEmits<{
  flip: [tileId: string]
}>()

const screenWidth = ref(window.innerWidth)
const screenHeight = ref(window.innerHeight)

const updateScreenSize = () => {
  screenWidth.value = window.innerWidth
  screenHeight.value = window.innerHeight
}

onMounted(() => {
  window.addEventListener('resize', updateScreenSize)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateScreenSize)
})

const cols = computed(() => {
  switch (props.difficulty) {
    case '2x2':
      return 2
    case '4x4':
      return 4
    case '4x5':
      return 4
    case '4x6':
      return 4
    default:
      return 4
  }
})

const rows = computed(() => {
  switch (props.difficulty) {
    case '2x2':
      return 2
    case '4x4':
      return 4
    case '4x5':
      return 5
    case '4x6':
      return 6
    default:
      return 4
  }
})

// Constants for responsive design
const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024
} as const

const SPACING = {
  MOBILE_PADDING: 32,
  TABLET_PADDING: 64,
  MOBILE_VERTICAL_OFFSET: 200,
  DESKTOP_VERTICAL_OFFSET: 150,
  MOBILE_GAP: 8,
  DESKTOP_GAP: 12
} as const

const GRID_CONFIG = {
  CARD_WIDTH: 120,
  CARD_HEIGHT: 240,
  MIN_GRID_WIDTH_MOBILE: 320,
  MIN_GRID_WIDTH_DESKTOP: 700,
  MAX_DESKTOP_WIDTH: 1200,
  DESKTOP_WIDTH_RATIO: 0.8
} as const

const gridDimensions = computed(() => {
  const isMobile = screenWidth.value < BREAKPOINTS.MOBILE
  const isTablet = screenWidth.value >= BREAKPOINTS.MOBILE && screenWidth.value < BREAKPOINTS.TABLET
  
  // Calculate available space
  const availableWidth = isMobile ? screenWidth.value - SPACING.MOBILE_PADDING : 
                        isTablet ? screenWidth.value - SPACING.TABLET_PADDING : 
                        Math.min(screenWidth.value * GRID_CONFIG.DESKTOP_WIDTH_RATIO, GRID_CONFIG.MAX_DESKTOP_WIDTH)
  
  const availableHeight = screenHeight.value - (isMobile ? SPACING.MOBILE_VERTICAL_OFFSET : SPACING.DESKTOP_VERTICAL_OFFSET)
  
  // Minimum grid width based on device
  const minGridWidth = isMobile ? GRID_CONFIG.MIN_GRID_WIDTH_MOBILE : GRID_CONFIG.MIN_GRID_WIDTH_DESKTOP
  
  // Base dimensions for different difficulties
  const cardWidth = GRID_CONFIG.CARD_WIDTH
  const cardHeight = GRID_CONFIG.CARD_HEIGHT
  const gap = isMobile ? SPACING.MOBILE_GAP : SPACING.DESKTOP_GAP
  
  const baseDimensions = {
    '2x2': { 
      width: Math.max((cardWidth * 2) + (gap * 1), minGridWidth), 
      height: (cardHeight * 2) + (gap * 1) 
    },
    '4x4': { 
      width: Math.max((cardWidth * 4) + (gap * 3), minGridWidth), 
      height: (cardHeight * 4) + (gap * 3) 
    },
    '4x5': { 
      width: Math.max((cardWidth * 4) + (gap * 3), minGridWidth), 
      height: (cardHeight * 5) + (gap * 4) 
    },
    '4x6': { 
      width: Math.max((cardWidth * 4) + (gap * 3), minGridWidth), 
      height: (cardHeight * 6) + (gap * 5) 
    }
  }
  
  const base = baseDimensions[props.difficulty] || baseDimensions['4x4']
  
  // Scale to fit available space, but respect minimum width
  const scaleX = availableWidth / base.width
  const scaleY = availableHeight / base.height
  const scale = Math.min(scaleX, scaleY, 1)
  
  // Ensure minimum width is respected
  const finalWidth = Math.max(Math.floor(base.width * scale), minGridWidth)
  const finalHeight = Math.floor(base.height * scale)
  
  return {
    width: finalWidth,
    height: finalHeight
  }
})

const gridWidth = computed(() => `${gridDimensions.value.width}px`)

const gridGap = computed(() => {
  const isMobile = screenWidth.value < BREAKPOINTS.MOBILE
  return isMobile ? `${SPACING.MOBILE_GAP}px` : `${SPACING.DESKTOP_GAP}px`
})
</script>

<style scoped>
.game-board {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.game-grid {
  margin: 0 auto;
}

@media (max-width: 767px) {
  .game-board {
    padding: 0.5rem;
  }
}
</style>
