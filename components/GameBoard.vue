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
import type { GameTile as GameTileType, DifficultyLevel } from '../types/game'
import type { ResponsiveBreakpoints, SpacingConfig, GridConfig, GridDimensions } from '../types/ui'
import { UI_CONFIG } from '../config/ui'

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

// Use centralized UI configuration
const BREAKPOINTS: ResponsiveBreakpoints = {
  MOBILE: UI_CONFIG.BREAKPOINTS.MOBILE,
  TABLET: UI_CONFIG.BREAKPOINTS.TABLET
} as const

const SPACING: SpacingConfig = {
  MOBILE_PADDING: UI_CONFIG.SPACING.MOBILE_PADDING,
  TABLET_PADDING: UI_CONFIG.SPACING.TABLET_PADDING,
  MOBILE_VERTICAL_OFFSET: UI_CONFIG.SPACING.MOBILE_VERTICAL_OFFSET,
  DESKTOP_VERTICAL_OFFSET: UI_CONFIG.SPACING.DESKTOP_VERTICAL_OFFSET,
  MOBILE_GAP: UI_CONFIG.SPACING.MOBILE_GAP,
  DESKTOP_GAP: UI_CONFIG.SPACING.DESKTOP_GAP
} as const

const GRID_CONFIG: GridConfig = {
  CARD_WIDTH: UI_CONFIG.GRID.CARD_WIDTH,
  CARD_HEIGHT: UI_CONFIG.GRID.CARD_HEIGHT,
  MIN_GRID_WIDTH_MOBILE: UI_CONFIG.GRID.MIN_GRID_WIDTH_MOBILE,
  MIN_GRID_WIDTH_DESKTOP: UI_CONFIG.GRID.MIN_GRID_WIDTH_DESKTOP,
  MAX_DESKTOP_WIDTH: UI_CONFIG.GRID.MAX_DESKTOP_WIDTH,
  DESKTOP_WIDTH_RATIO: UI_CONFIG.GRID.DESKTOP_WIDTH_RATIO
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
  
  // For mobile, use almost full width
  const finalWidth = isMobile ? Math.max(availableWidth, minGridWidth) : Math.max(Math.floor(base.width * scale), minGridWidth)
  const finalHeight = Math.floor(base.height * scale)
  
  return {
    width: finalWidth,
    height: finalHeight
  } as GridDimensions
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
    padding: 0.25rem;
  }
}

/* iPhone 12 specific optimizations */
@media (max-width: 390px) {
  .game-board {
    padding: 0.125rem;
  }
}
</style>
