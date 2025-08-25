<template>
  <!-- Desktop Layout -->
  <div v-if="layout === 'desktop'" class="space-y-3 sm:space-y-4">
    <AppButton
      :title="audioEnabled ? 'Wyłącz dźwięki' : 'Włącz dźwięki'"
      variant="default"
      size="full"
      :icon="audioEnabled ? 'material-symbols:volume-up' : 'material-symbols:volume-off'"
      :class="`min-h-[${UI_CONFIG.BUTTON_HEIGHTS.DESKTOP_STANDARD}px] text-base font-medium`"
      @click="$emit('toggleAudio')"
    >
      {{ audioEnabled ? 'Wyłącz dźwięk' : 'Włącz dźwięk' }}
    </AppButton>

    <AppButton 
      variant="gradient-red" 
      size="full" 
      icon="material-symbols:refresh"
      :class="`min-h-[${UI_CONFIG.BUTTON_HEIGHTS.DESKTOP_STANDARD}px] text-base font-medium`"
      @click="$emit('resetGame')">
      Nowa Gra
    </AppButton>

    <AppButton 
      variant="gradient-blue" 
      size="full" 
      icon="material-symbols:settings"
      :class="`min-h-[${UI_CONFIG.BUTTON_HEIGHTS.DESKTOP_STANDARD}px] text-base font-medium`"
      @click="$emit('resetToSetup')">
      Zmień Poziom
    </AppButton>
  </div>

  <!-- Mobile Compact Layout -->
  <div v-else class="flex gap-2">
    <AppButton
      :title="audioEnabled ? 'Wyłącz dźwięki' : 'Włącz dźwięki'"
      variant="default"
      size="sm"
      :icon="audioEnabled ? 'material-symbols:volume-up' : 'material-symbols:volume-off'"
      :class="`min-h-[${UI_CONFIG.BUTTON_HEIGHTS.MOBILE_COMPACT}px] w-[${UI_CONFIG.BUTTON_HEIGHTS.MOBILE_COMPACT}px] p-1 text-base`"
      @click="$emit('toggleAudio')"
    />
    <AppButton
      title="Nowa Gra"
      variant="gradient-red"
      size="sm"
      icon="material-symbols:refresh"
      :class="`min-h-[${UI_CONFIG.BUTTON_HEIGHTS.MOBILE_COMPACT}px] w-[${UI_CONFIG.BUTTON_HEIGHTS.MOBILE_COMPACT}px] p-1 text-base`"
      @click="$emit('resetGame')"
    />
    <AppButton
      title="Zmień Poziom"
      variant="gradient-blue"
      size="sm"
      icon="material-symbols:settings"
      :class="`min-h-[${UI_CONFIG.BUTTON_HEIGHTS.MOBILE_COMPACT}px] w-[${UI_CONFIG.BUTTON_HEIGHTS.MOBILE_COMPACT}px] p-1 text-base`"
      @click="$emit('resetToSetup')"
    />
  </div>
</template>

<script setup lang="ts">
import AppButton from '../ui/Button.vue'
import { UI_CONFIG } from '../../config/ui'

defineOptions({
  name: 'GameControls'
})

interface Props {
  audioEnabled?: boolean
  layout?: 'mobile' | 'desktop'
}

withDefaults(defineProps<Props>(), {
  audioEnabled: false,
  layout: 'desktop'
})

defineEmits<{
  toggleAudio: []
  resetGame: []
  resetToSetup: []
}>()
</script>

<style>

</style>
