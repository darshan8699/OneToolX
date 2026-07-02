import { Dimensions, Platform } from 'react-native';

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

// ─── Screen dimensions ────────────────────────────────────────────────────────
const { width: W, height: H } = Dimensions.get('window');
export const SCREEN_WIDTH  = W;
export const SCREEN_HEIGHT = H;

// ─── Grid helpers ─────────────────────────────────────────────────────────────
/** Number of tool-card columns on the dashboard. */
export const GRID_COLS = 3;

/** Horizontal padding on each side of the grid. */
export const GRID_PADDING = 16;

/** Gap between cards (horizontal & vertical). */
export const GRID_GAP = 10;

/**
 * Width of each tool card, computed so exactly GRID_COLS cards fit per row
 * with GRID_PADDING on each side and GRID_GAP between every column.
 */
export const CARD_WIDTH = Math.floor(
  (W - GRID_PADDING * 2 - GRID_GAP * (GRID_COLS - 1)) / GRID_COLS,
);
