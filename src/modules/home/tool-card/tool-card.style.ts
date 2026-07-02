import { StyleSheet, Platform } from 'react-native';
import { CARD_WIDTH, GRID_GAP, Radius, Spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: Radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    paddingTop: Spacing.xl,       // space above emoji (gradient band is absolute)
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.sm,
    alignItems: 'center',
    gap: Spacing.xs,
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: Platform.select({ ios: 0.18, android: 0.3 }) ?? 0.18,
    shadowRadius: 10,
    elevation: 5,
    position: 'relative',
    minHeight: 120,
  },

  // Full-width gradient band at top (accentColor → transparent)
  gradientBand: {
    ...StyleSheet.absoluteFillObject,
    bottom: '55%',             // only covers top ~45% of card height
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },

  // Subtle corner glow dot (top-left)
  cornerGlow: {
    position: 'absolute',
    top: -12,
    left: -12,
    width: 36,
    height: 36,
    borderRadius: 18,
    opacity: 0.35,
  },

  emoji: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },

  title: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.1,
    textAlign: 'center',
  },

  description: {
    fontSize: 9,
    lineHeight: 13,
    textAlign: 'center',
    opacity: 0.85,
  },
});
