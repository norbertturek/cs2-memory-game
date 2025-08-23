<template>
  <!-- Side Stats (Moves and Timer) -->

</template>

<script setup lang="ts">
interface Props {
  moves: number
  elapsedTime: number
  progress: number
  matchedPairs: number
  totalPairs: number
  isGameComplete: boolean
  formattedTime: string
  showProgressOnly?: boolean
}

defineProps<Props>()
</script>

<style scoped>
.stat-item {
  @apply flex flex-col items-center justify-center;
}
</style>
