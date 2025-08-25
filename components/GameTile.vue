<template>
  <div class="flip-card" :data-matched="tile.isMatched" @click="handleClick" 
       @mousemove="handleMouseMove" @mouseleave="handleMouseLeave" ref="cardRef">
    <div class="flip-card-inner" :class="{ 'is-flipped': tile.isFlipped || tile.isMatched }"
         :style="parallaxStyle">
      <!-- Tył karty (znak zapytania) -->
      <div class="flip-card-front">
        <div class="card-content">
          <span class="question-mark">?</span>
        </div>
      </div>
      
      <!-- Przód karty (CS2 skin) -->
      <div class="flip-card-back" :style="cardStyle">
        <div class="card-content">
          <NuxtImg 
            :src="tile.skin.imagePath" 
            :alt="`${tile.skin.weapon} ${tile.skin.name}`"
            class="skin-image"
            loading="lazy"
            format="webp"
            quality="85"
          />
          <div class="skin-info">
            <div class="weapon-name">{{ tile.skin.weapon }}</div>
            <div class="skin-name">{{ tile.skin.name }}</div>
            <div class="rarity-badge">{{ tile.skin.rarity }}</div>
          </div>
        </div>
      </div>
    </div>
    
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { GameTile } from '../types/game'

interface Props {
  tile: GameTile
}

const props = defineProps<Props>()
const emit = defineEmits<{
  flip: [tileId: string]
}>()

const cardRef = ref<HTMLElement>()
const mouseX = ref(0)
const mouseY = ref(0)
const isHovered = ref(false)

const cardStyle = computed(() => {
  const skin = props.tile.skin
  if (!skin || !skin.gradientFrom || !skin.gradientTo) {
    return {
      background: 'linear-gradient(135deg, #666, #333)',
      borderColor: '#666',
      '--glow-color': '#66666680'
    }
  }
  
  return {
    background: `linear-gradient(135deg, ${skin.gradientFrom}, ${skin.gradientTo})`,
    borderColor: skin.gradientFrom,
    '--glow-color': `${skin.gradientFrom}80`
  }
})

const handleClick = () => {
  if (!props.tile.isFlipped && !props.tile.isMatched) {
    emit('flip', props.tile.id)
  }
}

const handleMouseMove = (event: MouseEvent) => {
  if (!cardRef.value) return
  
  const rect = cardRef.value.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  
  mouseX.value = (event.clientX - centerX) / rect.width
  mouseY.value = (event.clientY - centerY) / rect.height
  isHovered.value = true
}

const handleMouseLeave = () => {
  mouseX.value = 0
  mouseY.value = 0
  isHovered.value = false
}

const parallaxStyle = computed(() => {
  // Don't apply parallax to flipped or matched cards
  if (props.tile.isFlipped || props.tile.isMatched) {
    return {}
  }
  
  if (!isHovered.value) {
    return {
      transform: 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
      transition: 'transform 0.3s ease-out'
    }
  }
  
  const rotateX = mouseY.value * -10 // Max 10 degrees
  const rotateY = mouseX.value * 10   // Max 10 degrees
  const translateZ = isHovered.value ? 20 : 0
  
  return {
    transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px)`,
    transition: 'none'
  }
})
</script>

<style scoped>
.flip-card {
  background-color: transparent;
  width: 100%;
  height: 100%;
  aspect-ratio: 1 / 1.2;
  perspective: 1000px;
  cursor: pointer;
  display: block;
  transition: all 0.3s ease;
  transform-style: preserve-3d;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

/* Ensure flip animation takes precedence over parallax */
.flip-card-inner.is-flipped {
  transform: rotateY(180deg) !important;
}

.flip-card-front, 
.flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  border-radius: 12px;
  border: 1px solid rgba(75, 85, 99, 0.5);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  overflow: hidden;
}

.flip-card-front {
  background: linear-gradient(135deg, #374151, #1f2937);
  color: white;
}

.flip-card-back {
  transform: rotateY(180deg);
  color: white;
}

.card-content {
  padding: 8px;
  text-align: center;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
}

.skin-image {
  object-fit: contain;
  max-width: 100%;
  max-height: 60%;
  flex-shrink: 1;
}

.skin-info {
  flex-shrink: 0;
  margin-top: auto;
  min-height: 40%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.question-mark {
  font-size: 2rem;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

@media (max-width: 767px) {
  .question-mark {
    font-size: 1.5rem;
  }
}

@media (max-width: 390px) {
  .question-mark {
    font-size: 1.25rem;
  }
}

.weapon-name {
  font-size: 0.875rem;
  font-weight: bold;
  margin-bottom: 4px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7);
}

.skin-name {
  font-size: 0.75rem;
  font-weight: 500;
  margin-bottom: 4px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7);
}

.rarity-badge {
  font-size: 0.625rem;
  background: rgba(0, 0, 0, 0.3);
  padding: 2px 6px;
  border-radius: 4px;
  display: inline-block;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7);
}

@media (max-width: 767px) {
  .weapon-name {
    font-size: 0.75rem;
    margin-bottom: 2px;
  }
  
  .skin-name {
    font-size: 0.625rem;
    margin-bottom: 2px;
  }
  
  .rarity-badge {
    font-size: 0.5rem;
    padding: 1px 4px;
  }
}

@media (max-width: 390px) {
  .weapon-name {
    font-size: 0.625rem;
  }
  
  .skin-name {
    font-size: 0.5rem;
  }
  
  .rarity-badge {
    font-size: 0.4rem;
    padding: 1px 3px;
  }
}

/* Matched card effects - only for matched cards */
.flip-card[data-matched="true"] .flip-card-back {
  transform: rotateY(180deg) translateZ(12px);
  box-shadow: 
    0 12px 40px rgba(0, 0, 0, 0.6),
    0 0 25px var(--glow-color, rgba(255, 255, 255, 0.4)),
    0 0 50px var(--glow-color, rgba(255, 255, 255, 0.2));
  z-index: 1;
  position: relative;
}

/* Remove conflicting hover transform */
/* .flip-card:hover .flip-card-inner:not(.is-flipped) {
  transform: scale(1.05);
} */

.flip-card:hover .flip-card-front {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
}
</style>
