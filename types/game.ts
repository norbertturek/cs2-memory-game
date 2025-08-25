import type { CS2Skin } from '../data/cs2-skins'

export interface GameTile {
  id: string
  skin: CS2Skin
  isFlipped: boolean
  isMatched: boolean
  position: number
}

export type DifficultyLevel = '2x2' | '4x4' | '4x5' | '4x6'

export interface GameState {
  tiles: GameTile[]
  flippedTiles: GameTile[]
  moves: number
  matchedPairs: number
  totalPairs: number
  isGameComplete: boolean
  startTime: number | null
  elapsedTime: number
  difficulty: DifficultyLevel
  seed: string
}

export interface GameHistoryEntry {
  id: string
  playerName: string
  moves: number
  elapsedTime: number
  difficulty: DifficultyLevel
  completedAt: number
  seed: string
}

export interface GameConfig {
  readonly STORAGE_KEY: string
  readonly HISTORY_KEY: string
  readonly MAX_HISTORY_ENTRIES: number
  readonly FLIP_DELAY_MS: number
  readonly TIMER_INTERVAL_MS: number
}

export interface DifficultyConfig {
  rows: number
  cols: number
  totalTiles: number
}
