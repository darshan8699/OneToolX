import { Platform } from 'react-native';

// ─── Brand Palette ────────────────────────────────────────────────────────────
export const Palette = {
  // Accent / Brand
  accent:      '#3C87F7',  // electric blue
  accentCyan:  '#00C7BE',  // teal-cyan
  accentGold:  '#FFD700',  // gold
  accentAmber: '#FF9500',  // amber/orange

  // Semantic
  success: '#34C759',  // gains / positive
  danger:  '#FF3B30',  // losses / error
  warning: '#FFD60A',  // caution

  // Neutrals (dark)
  navy900: '#0A1520',
  navy800: '#0D1B2A',
  navy700: '#131F2E',
  navy600: '#1A2840',
  navy500: '#243350',

  // Surface glass
  glass04: 'rgba(255,255,255,0.04)',
  glass06: 'rgba(255,255,255,0.06)',
  glass10: 'rgba(255,255,255,0.10)',
  glass15: 'rgba(255,255,255,0.15)',

  // Borders
  borderSubtle:  'rgba(255,255,255,0.07)',
  borderDefault: 'rgba(255,255,255,0.12)',
  borderAccent:  'rgba(60,135,247,0.30)',
} as const;

// ─── Theme Color Tokens ────────────────────────────────────────────────────────
export const Colors = {
  light: {
    // Core
    text:                '#1A1A1E',
    textSecondary:       '#6C6C70',
    textMuted:           '#AEAEB2',
    background:          '#F2F2F7',
    backgroundElement:   '#FFFFFF',
    backgroundSelected:  '#E5E5EA',

    // Surfaces
    surface:    '#FFFFFF',
    surfaceAlt: '#F2F2F7',
    border:     'rgba(0,0,0,0.10)',

    // Brand (same across modes)
    accent:      Palette.accent,
    accentCyan:  Palette.accentCyan,
    accentGold:  Palette.accentGold,
    success:     Palette.success,
    danger:      Palette.danger,
    warning:     Palette.warning,

    // Tool accent backgrounds (light-mode friendly)
    commoditiesAccent: 'rgba(255,215,0,0.18)',
    marketAccent:      'rgba(52,199,89,0.18)',
    currencyAccent:    'rgba(60,135,247,0.18)',
    scaleAccent:       'rgba(94,92,230,0.18)',
    imageAccent:       'rgba(255,149,0,0.18)',
    musicAccent:       'rgba(255,45,85,0.18)',
    fileAccent:        'rgba(175,82,222,0.18)',
    pdfAccent:         'rgba(255,107,107,0.18)',
    qrAccent:          'rgba(0,199,190,0.18)',
    notesAccent:       'rgba(255,214,10,0.18)',
  },
  dark: {
    // Core
    text:                '#FFFFFF',
    textSecondary:       '#8E8E93',
    textMuted:           '#48484A',
    background:          Palette.navy800,
    backgroundElement:   Palette.navy700,
    backgroundSelected:  Palette.navy600,

    // Surfaces
    surface:    Palette.navy700,
    surfaceAlt: Palette.navy600,
    border:     Palette.borderSubtle,

    // Brand (same across modes)
    accent:      Palette.accent,
    accentCyan:  Palette.accentCyan,
    accentGold:  Palette.accentGold,
    success:     Palette.success,
    danger:      Palette.danger,
    warning:     Palette.warning,

    // Tool accent backgrounds (dark-mode glass)
    commoditiesAccent: 'rgba(255,215,0,0.13)',
    marketAccent:      'rgba(52,199,89,0.13)',
    currencyAccent:    'rgba(60,135,247,0.13)',
    scaleAccent:       'rgba(94,92,230,0.13)',
    imageAccent:       'rgba(255,149,0,0.13)',
    musicAccent:       'rgba(255,45,85,0.13)',
    fileAccent:        'rgba(175,82,222,0.13)',
    pdfAccent:         'rgba(255,107,107,0.13)',
    qrAccent:          'rgba(0,199,190,0.13)',
    notesAccent:       'rgba(255,214,10,0.13)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;
export type ColorScheme = keyof typeof Colors;
