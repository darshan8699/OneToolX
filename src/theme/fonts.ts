import { Platform } from 'react-native';

// ─── Platform font families ───────────────────────────────────────────────────
export const Fonts = Platform.select({
  ios: {
    sans:    'system-ui',
    serif:   'ui-serif',
    rounded: 'ui-rounded',
    mono:    'ui-monospace',
  },
  default: {
    sans:    'normal',
    serif:   'serif',
    rounded: 'normal',
    mono:    'monospace',
  },
  web: {
    sans:    'var(--font-display)',
    serif:   'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono:    'var(--font-mono)',
  },
});

// ─── Type Scale ───────────────────────────────────────────────────────────────
/** Named font size + weight constants matching the design system. */
export const TypeScale = {
  /** 34pt bold — hero numbers, splash wordmark */
  display: { fontSize: 34, fontWeight: '700' as const, lineHeight: 40, letterSpacing: -0.8 },
  /** 28pt semibold — screen title, greeting name */
  title:   { fontSize: 28, fontWeight: '700' as const, lineHeight: 34, letterSpacing: -0.5 },
  /** 22pt semibold — section headings */
  heading: { fontSize: 22, fontWeight: '600' as const, lineHeight: 28, letterSpacing: -0.3 },
  /** 17pt semibold — card titles, list items */
  subheading: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
  /** 15pt regular — body copy */
  body:    { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  /** 13pt medium — labels, secondary info */
  label:   { fontSize: 13, fontWeight: '500' as const, lineHeight: 18 },
  /** 12pt regular — captions, timestamps */
  caption: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
  /** 11pt medium — badges, micro labels */
  micro:   { fontSize: 11, fontWeight: '500' as const, lineHeight: 14 },
} as const;

export type TypeScaleKey = keyof typeof TypeScale;
