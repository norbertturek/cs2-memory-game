import { ref, onUnmounted, watch } from "vue";
import { cs2Skins } from "../data/cs2-skins";
import { useAudio } from "./useAudio";
import type {
  GameTile,
  DifficultyLevel,
  GameState,
  GameHistoryEntry,
  GameConfig,
} from "../types/game";

// Constants for game configuration
const GAME_CONFIG: GameConfig = {
  STORAGE_KEY: "cs2-memory-game-state",
  HISTORY_KEY: "cs2-memory-game-history",
  MAX_HISTORY_ENTRIES: 50,
  FLIP_DELAY_MS: 1000,
  TIMER_INTERVAL_MS: 10,
} as const;

export const useMemoryGame = () => {
  const { playFlipSound, playMatchSound, playVictoryMusic } = useAudio();

  const gameState = ref<GameState>({
    tiles: [],
    flippedTiles: [],
    moves: 0,
    matchedPairs: 0,
    totalPairs: 0,
    isGameComplete: false,
    startTime: null,
    elapsedTime: 0,
    difficulty: "4x4",
    seed: "",
  });

  const timer = ref<NodeJS.Timeout | null>(null);

  // Save game state to localStorage
  const saveGameState = () => {
    try {
      const stateToSave = {
        ...gameState.value,
        // Don't save flippedTiles as they are temporary
        flippedTiles: [],
        // Reset isFlipped for all tiles except matched ones
        tiles: gameState.value.tiles.map((tile) => ({
          ...tile,
          isFlipped: tile.isMatched ? tile.isFlipped : false,
        })),
      };
      localStorage.setItem(
        GAME_CONFIG.STORAGE_KEY,
        JSON.stringify(stateToSave)
      );
    } catch (error) {
      console.warn("Failed to save game state:", error);
    }
  };

  // Load game state from localStorage
  const loadGameState = (): GameState | null => {
    try {
      const saved = localStorage.getItem(GAME_CONFIG.STORAGE_KEY);
      if (saved) {
        const parsedState = JSON.parse(saved) as GameState;
        // Validate the saved state has required properties
        if (
          parsedState.tiles &&
          parsedState.difficulty &&
          parsedState.seed !== undefined
        ) {
          // Validate that tiles have proper skin structure
          const validTiles = parsedState.tiles.every(
            (tile) =>
              tile.skin &&
              tile.skin.gradientFrom &&
              tile.skin.gradientTo &&
              tile.skin.name &&
              tile.skin.weapon
          );

          if (validTiles) {
            return {
              ...parsedState,
              flippedTiles: [], // Reset flipped tiles
              startTime: parsedState.startTime
                ? Date.now() - parsedState.elapsedTime * 1000
                : null,
            };
          }
        }
      }
    } catch (error) {
      console.warn("Failed to load game state:", error);
    }
    return null;
  };

  // Clear saved game state
  const clearSavedState = () => {
    try {
      localStorage.removeItem(GAME_CONFIG.STORAGE_KEY);
    } catch (error) {
      console.warn("Failed to clear saved state:", error);
    }
  };

  // Save completed game to history
  const saveGameToHistory = (playerName: string) => {
    try {
      const historyEntry: GameHistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        playerName,
        moves: gameState.value.moves,
        elapsedTime: gameState.value.elapsedTime,
        difficulty: gameState.value.difficulty,
        completedAt: Date.now(),
        seed: gameState.value.seed,
      };

      const existingHistory = getGameHistory();
      const updatedHistory = [historyEntry, ...existingHistory].slice(
        0,
        GAME_CONFIG.MAX_HISTORY_ENTRIES
      );

      localStorage.setItem(
        GAME_CONFIG.HISTORY_KEY,
        JSON.stringify(updatedHistory)
      );
    } catch (error) {
      console.warn("Failed to save game to history:", error);
    }
  };

  // Get game history
  const getGameHistory = (): GameHistoryEntry[] => {
    try {
      const saved = localStorage.getItem(GAME_CONFIG.HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.warn("Failed to load game history:", error);
      return [];
    }
  };

  // Clear game history
  const clearGameHistory = () => {
    try {
      localStorage.removeItem(GAME_CONFIG.HISTORY_KEY);
    } catch (error) {
      console.warn("Failed to clear game history:", error);
    }
  };

  const getDifficultyConfig = (difficulty: DifficultyLevel) => {
    switch (difficulty) {
      case "2x2":
        return { rows: 2, cols: 2, totalTiles: 2 };
      case "4x4":
        return { rows: 4, cols: 4, totalTiles: 16 };
      case "4x5":
        return { rows: 4, cols: 5, totalTiles: 20 };
      case "4x6":
        return { rows: 4, cols: 6, totalTiles: 24 };
      default:
        return { rows: 4, cols: 4, totalTiles: 16 };
    }
  };

  // Seeded random number generator (Linear Congruential Generator)
  const createSeededRandom = (seed: string) => {
    let seedValue = 0;
    for (let i = 0; i < seed.length; i++) {
      seedValue =
        ((seedValue << 5) - seedValue + seed.charCodeAt(i)) & 0xffffffff;
    }

    return () => {
      seedValue = (seedValue * 1664525 + 1013904223) & 0xffffffff;
      return (seedValue >>> 0) / 0x100000000;
    };
  };

  const shuffleArray = <T>(array: T[], seed?: string): T[] => {
    const shuffled = [...array];
    const random = seed ? createSeededRandom(seed) : Math.random;

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
    }
    return shuffled;
  };

  // Parse seed to extract difficulty and random value
  const parseSeed = (seed: string): { difficulty: DifficultyLevel; randomValue: string } | null => {
    const parts = seed.split('-');
    if (parts.length >= 2) {
      const difficulty = parts[0] as DifficultyLevel;
      const randomValue = parts.slice(1).join('-');
      // Validate difficulty
      if (['2x2', '4x4', '4x5', '4x6'].includes(difficulty)) {
        return { difficulty, randomValue };
      }
    }
    return null;
  };

  // Generate seed with difficulty prefix
  const generateSeed = (difficulty: DifficultyLevel, randomValue?: string): string => {
    const value = randomValue || Date.now().toString();
    return `${difficulty}-${value}`;
  };

  const initializeGame = (difficulty: DifficultyLevel, seed?: string) => {
    const config = getDifficultyConfig(difficulty);
    const pairsNeeded = config.totalTiles / 2;

    // Generate seed if not provided, or use provided seed
    const gameSeed = seed || generateSeed(difficulty);

    // Extract random value from seed for shuffling
    const parsedSeed = parseSeed(gameSeed);
    const randomValue = parsedSeed ? parsedSeed.randomValue : gameSeed;

    // Select random skins for the game using the random part of seed
    const selectedSkins = shuffleArray(cs2Skins, randomValue).slice(
      0,
      pairsNeeded
    );

    // Create pairs of tiles
    const tilePairs: GameTile[] = [];
    selectedSkins.forEach((skin) => {
      // Create two tiles for each skin
      for (let i = 0; i < 2; i++) {
        tilePairs.push({
          id: `${skin.id}-${i}`,
          skin,
          isFlipped: false,
          isMatched: false,
          position: tilePairs.length,
        });
      }
    });

    // Shuffle the tiles using the same random value
    const shuffledTiles = shuffleArray(tilePairs, randomValue).map(
      (tile, index) => ({
        ...tile,
        position: index,
      })
    );

    gameState.value = {
      tiles: shuffledTiles,
      flippedTiles: [],
      moves: 0,
      matchedPairs: 0,
      totalPairs: pairsNeeded,
      isGameComplete: false,
      startTime: null,
      elapsedTime: 0,
      difficulty,
      seed: gameSeed,
    };

    // Save initial game state
    saveGameState();

    // Start timer immediately when game is initialized
    startTimer();
  };

  const startTimer = () => {
    if (gameState.value.startTime === null) {
      gameState.value.startTime = Date.now();
    }

    timer.value = setInterval(() => {
      if (gameState.value.startTime && !gameState.value.isGameComplete) {
        gameState.value.elapsedTime = Math.floor(
          (Date.now() - gameState.value.startTime) / 1000
        );
      }
    }, 1000);
  };

  const stopTimer = () => {
    if (timer.value) {
      clearInterval(timer.value);
      timer.value = null;
    }
  };

  const flipTile = (tileId: string) => {
    const tile = gameState.value.tiles.find((t) => t.id === tileId);
    if (
      !tile ||
      tile.isFlipped ||
      tile.isMatched ||
      gameState.value.flippedTiles.length >= 2
    ) {
      return;
    }

    tile.isFlipped = true;
    gameState.value.flippedTiles.push(tile);

    // Play flip sound
    playFlipSound();

    if (gameState.value.flippedTiles.length === 2) {
      gameState.value.moves++;
      checkForMatch();
    }

    // Don't save state immediately after flip - wait for match check
    // saveGameState()
  };

  const checkForMatch = () => {
    const [tile1, tile2] = gameState.value.flippedTiles;

    if (!tile1 || !tile2) return;

    if (tile1.skin.id === tile2.skin.id) {
      // Match found
      tile1.isMatched = true;
      tile2.isMatched = true;
      gameState.value.matchedPairs++;
      gameState.value.flippedTiles = [];

      // Play match sound
      playMatchSound();

      // Check if game is complete
      if (gameState.value.matchedPairs === gameState.value.totalPairs) {
        gameState.value.isGameComplete = true;
        stopTimer();
        // Clear saved state when game is completed
        clearSavedState();
        // Play victory music when game is completed
        playVictoryMusic();
        // Game will be saved to history when player name is available
      } else {
        // Save state after successful match
        saveGameState();
      }
    } else {
      // No match - flip tiles back after delay
      setTimeout(() => {
        if (tile1 && tile2) {
          tile1.isFlipped = false;
          tile2.isFlipped = false;
          gameState.value.flippedTiles = [];
          // Save state after tiles are flipped back
          saveGameState();
        }
      }, GAME_CONFIG.FLIP_DELAY_MS);
    }
  };

  const resetGame = (newSeed?: string) => {
    stopTimer();
    clearSavedState();
    const currentDifficulty = gameState.value.difficulty;
    if (newSeed) {
      const parsedSeed = parseSeed(newSeed);
      const difficulty = parsedSeed ? parsedSeed.difficulty : currentDifficulty;
      initializeGame(difficulty, newSeed);
    } else {
      // Generate new seed with same difficulty
      const newGeneratedSeed = generateSeed(currentDifficulty);
      initializeGame(currentDifficulty, newGeneratedSeed);
    }
  };

  const changeDifficulty = (difficulty: DifficultyLevel, seed?: string) => {
    stopTimer();
    clearSavedState();
    initializeGame(difficulty, seed);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const getProgress = (): number => {
    return gameState.value.totalPairs > 0
      ? Math.round(
          (gameState.value.matchedPairs / gameState.value.totalPairs) * 100
        )
      : 0;
  };

  // Watch for game state changes and auto-save (except for temporary flipped tiles)
  watch(
    () => [
      gameState.value.moves,
      gameState.value.matchedPairs,
      gameState.value.elapsedTime,
    ],
    () => {
      if (gameState.value.tiles.length > 0 && !gameState.value.isGameComplete) {
        saveGameState();
      }
    },
    { deep: true }
  );

  // Restore saved game state on initialization
  const restoreGameState = () => {
    const savedState = loadGameState();
    if (
      savedState &&
      savedState.tiles.length > 0 &&
      !savedState.isGameComplete
    ) {
      gameState.value = savedState;
      // Restart timer if game was in progress
      if (savedState.startTime) {
        startTimer();
      }
      return true;
    }
    return false;
  };

  // Cleanup timer on unmount
  onUnmounted(() => {
    stopTimer();
  });

  return {
    gameState,
    initializeGame,
    flipTile,
    resetGame,
    changeDifficulty,
    formatTime,
    getProgress,
    getDifficultyConfig,
    restoreGameState,
    clearSavedState,
    saveGameToHistory,
    getGameHistory,
    clearGameHistory,
    parseSeed,
    generateSeed,
  };
};
