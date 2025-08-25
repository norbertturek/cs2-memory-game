# CS2 Memory Game (Nuxt 3)

CS2‑themed memory game built with Vue 3, Nuxt 3, TypeScript, and Tailwind CSS. Match pairs of Counter‑Strike 2 skins with smooth 3D flips, rarity‑based gradients, multiple difficulties, seeded shuffles, stats, and responsive layout.

## Features

- Deterministic, seed‑based shuffling (shareable layouts)
- 3 difficulty levels: 4x4, 4x5, 4x6
- Smooth 3D card flip animation (~700ms)
- Rarity‑based gradients and authentic CS2 skins
- Stats: moves counter, timer, progress bar
- Local persistence: resume session, game history
- Fully responsive (mobile/tablet/desktop)

## How to Play

- Start: Enter player name, optionally a seed, choose difficulty in `GameSetup`.
- Match: Click cards to reveal and match pairs.
- Complete: See overlay with total moves and time in `GameComplete`.
- New Game: Use controls to reshuffle (reuses current seed) or change difficulty.

## Seeded Games

- Same seed + same difficulty = identical layout.
- Leave seed empty to use timestamp.
- Seed is stored and displayed during the game (`PlayerInfo`).

## Responsive Design

- Mobile‑first with adaptive grid dimensions and gaps.
- Sticky sidebars on desktop, compact controls on mobile.
- Automatic grid scaling based on viewport.

## Project Structure

```
app/app.vue                 # Main interface (game setup + layout + progress)
components/
  GameBoard.vue            # Grid layout and scaling
  GameHeader.vue
  game/
    GameSetup.vue          # Name, seed, difficulty
    GameControls.vue       # Audio toggle, new game, change level
    PlayerInfo.vue         # Player and seed info
    GameComplete.vue       # Completion overlay
    MobilePlayerStats.vue  # Mobile top stats + controls
  ui/
    Button.vue, Card.vue, Input.vue, StatItem.vue
composables/
  useMemoryGame.ts         # Core game logic (shuffle, timer, state)
  useAudio.ts              # Audio on/off state
config/ui.ts               # Central UI constants (breakpoints, sizes, timing)
data/cs2-skins.ts          # Skins + rarity colors
types/                     # Game/UI TypeScript types
```

## Key Implementation Notes

- `useMemoryGame.ts`
  - Seeded RNG (LCG), deterministic `shuffleArray()`
  - `initializeGame()`, `resetGame()`, `changeDifficulty()` handle seeds
  - `gameState` includes: tiles, moves, elapsedTime, matchedPairs, totalPairs, difficulty, seed, isGameComplete

- `GameBoard.vue`
  - Native CSS Grid with dynamic `rows/cols`, responsive gap/width
  - Scales to fit viewport using values from `UI_CONFIG`

- `app/app.vue`
  - Restores saved game on mount, saves completed games to history
  - Desktop sidebars + mobile top stats; bottom progress bar shows completion percentage

## UI Configuration

- Centralized in `config/ui.ts` (breakpoints, spacing, button heights, grid/card sizes, animation durations, progress bar sizes). Update here to tune visuals globally.

---

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
