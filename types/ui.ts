export interface ResponsiveBreakpoints {
  readonly MOBILE: number
  readonly TABLET: number
}

export interface SpacingConfig {
  readonly MOBILE_PADDING: number
  readonly TABLET_PADDING: number
  readonly MOBILE_VERTICAL_OFFSET: number
  readonly DESKTOP_VERTICAL_OFFSET: number
  readonly MOBILE_GAP: number
  readonly DESKTOP_GAP: number
}

export interface GridConfig {
  readonly CARD_WIDTH: number
  readonly CARD_HEIGHT: number
  readonly MIN_GRID_WIDTH_MOBILE: number
  readonly MIN_GRID_WIDTH_DESKTOP: number
  readonly MAX_DESKTOP_WIDTH: number
  readonly DESKTOP_WIDTH_RATIO: number
}

export interface GridDimensions {
  width: number
  height: number
}
