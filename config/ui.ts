// UI Configuration Constants
// Centralized configuration for consistent UI values across the application

export const UI_CONFIG = {
  // Button sizes
  BUTTON_HEIGHTS: {
    MOBILE_COMPACT: 36,
    DESKTOP_STANDARD: 48,
    LARGE: 56,
  },

  // Responsive breakpoints
  BREAKPOINTS: {
    MOBILE: 768,
    TABLET: 1024,
    DESKTOP: 1200,
  },

  // Spacing values
  SPACING: {
    MOBILE_PADDING: 8,
    TABLET_PADDING: 32,
    MOBILE_VERTICAL_OFFSET: 140,
    DESKTOP_VERTICAL_OFFSET: 150,
    MOBILE_GAP: 4,
    DESKTOP_GAP: 12,
    GRID_GAP_MOBILE: 8,
    GRID_GAP_DESKTOP: 12,
  },

  // Grid configuration
  GRID: {
    CARD_WIDTH: 85,
    CARD_HEIGHT: 102,
    MIN_GRID_WIDTH_MOBILE: 340,
    MIN_GRID_WIDTH_DESKTOP: 700,
    MAX_DESKTOP_WIDTH: 1200,
    DESKTOP_WIDTH_RATIO: 0.8,
  },

  // Animation durations (in ms)
  ANIMATIONS: {
    FLIP_DURATION: 700,
    TOOLTIP_DURATION: 2000,
    TRANSITION_DURATION: 300,
  },

  // Z-index layers
  Z_INDEX: {
    TOOLTIP: 50,
    MODAL: 100,
    OVERLAY: 200,
  },

  // Typography sizes
  TYPOGRAPHY: {
    MOBILE_QUESTION_MARK: '1.25rem',
    TABLET_QUESTION_MARK: '1.5rem',
    DESKTOP_QUESTION_MARK: '2rem',
  },

  // Progress bar heights
  PROGRESS_BAR: {
    MOBILE_HEIGHT: 12, // 3 * 4px (h-3)
    DESKTOP_HEIGHT: 16, // 4 * 4px (h-4)
  },
} as const

// Type exports for better TypeScript support
export type ButtonHeight = typeof UI_CONFIG.BUTTON_HEIGHTS[keyof typeof UI_CONFIG.BUTTON_HEIGHTS]
export type Breakpoint = typeof UI_CONFIG.BREAKPOINTS[keyof typeof UI_CONFIG.BREAKPOINTS]
export type SpacingValue = typeof UI_CONFIG.SPACING[keyof typeof UI_CONFIG.SPACING]
