import { StyleSheet } from 'react-native';
import { Palette, Radius, Spacing } from '@/theme';

export const styles = StyleSheet.create({

  // ── Section wrapper ─────────────────────────────────────────────────────────
  heroSection: {
    width: '100%',
    gap: Spacing.md,
    marginBottom: Spacing.sm,
  },

  // ── Top bar ─────────────────────────────────────────────────────────────────
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xs,
  },

  // Logo badge (OTX pill)
  logoBadge: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    borderWidth: 1,
    backgroundColor: 'rgba(60,135,247,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadgeText: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // Right side (bell + avatar)
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },

  // Icon button (notification bell)
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    position: 'relative',
  },
  iconBtnText: {
    fontSize: 18,
  },

  // Red notification dot
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Palette.danger,
    borderWidth: 1.5,
    borderColor: Palette.navy800,
  },

  // User avatar
  avatar: {
    width: 38,
    height: 38,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },

  // ── Greeting block ──────────────────────────────────────────────────────────
  greetingBlock: {
    paddingHorizontal: Spacing.xs,
    gap: 2,
  },
  greetingLabel: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  greetingName: {
    letterSpacing: -0.8,
  },

  // ── Ticker scroll ───────────────────────────────────────────────────────────
  tickerScroll: {
    paddingHorizontal: Spacing.xs,
    gap: Spacing.sm,
    paddingRight: Spacing.md,
  },
  tickerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
    minWidth: 160,
  },
  tickerIcon: {
    fontSize: 22,
  },
  tickerName: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.2,
    marginBottom: 1,
  },
  tickerValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tickerPrice: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  tickerChange: {
    fontSize: 11,
    fontWeight: '600',
  },
});
