import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  Keyframe,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { ThemedText } from '@/common/themed-text';
import { Palette } from '@/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('screen');
const INITIAL_SCALE_FACTOR = SCREEN_HEIGHT / 90;

// ─── Exit keyframe (solid color shrinks then fades out) ───────────────────────
const overlayKeyframe = new Keyframe({
  0: {
    transform: [{ scale: INITIAL_SCALE_FACTOR }],
    opacity: 1,
  },
  20: { opacity: 1 },
  70: {
    opacity: 0,
    easing: Easing.elastic(0.7),
  },
  100: {
    opacity: 0,
    transform: [{ scale: 1 }],
    easing: Easing.elastic(0.7),
  },
});

// ─── Logo scale-in keyframe ────────────────────────────────────────────────────
const logoKeyframe = new Keyframe({
  0: {
    transform: [{ scale: 0.75 }],
    opacity: 0,
  },
  50: {
    transform: [{ scale: 0.75 }],
    opacity: 0,
  },
  100: {
    transform: [{ scale: 1 }],
    opacity: 1,
    easing: Easing.out(Easing.back(1.4)),
  },
});

// Duration in ms
const DURATION = 1800;

// ─── Animated splash overlay (covers screen, then reveals app) ────────────────
export function AnimatedSplashOverlay() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <Animated.View
      entering={overlayKeyframe.duration(DURATION).withCallback((finished) => {
        'worklet';
        if (finished) scheduleOnRN(setVisible, false);
      })}
      style={styles.overlay}
    >
      <LinearGradient
        colors={[Palette.navy900, Palette.navy800, '#000000']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Outer glow ring */}
      <View style={styles.glowRing} />

      {/* Logo icon */}
      <Animated.View entering={logoKeyframe.duration(DURATION)} style={styles.logoContainer}>
        {/* Hexagon icon */}
        <View style={styles.hexWrapper}>
          <LinearGradient
            colors={[Palette.accent, Palette.accentCyan]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.hexGradient}
          />
          <ThemedText style={styles.hexEmoji}>⚡</ThemedText>
        </View>

        {/* Wordmark */}
        <View style={styles.wordmarkRow}>
          <ThemedText style={styles.wordmarkMain}>OneTool</ThemedText>
          <ThemedText style={styles.wordmarkX}>X</ThemedText>
        </View>

        {/* Tagline */}
        <ThemedText style={styles.tagline}>Your Ultimate Utility Suite</ThemedText>
      </Animated.View>

      {/* Pulse loader at bottom */}
      <PulseRing />

      {/* Version */}
      <ThemedText style={styles.version}>v1.0</ThemedText>
    </Animated.View>
  );
}

// ─── Pulsing ring loader ───────────────────────────────────────────────────────
function PulseRing() {
  const opacity = useSharedValue(0.3);

  opacity.value = withDelay(
    400,
    withRepeat(
      withSequence(
        withTiming(1, { duration: 700, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.3, { duration: 700, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    ),
  );

  const animStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View style={[styles.pulseRing, animStyle]} />
  );
}

// ─── Legacy AnimatedIcon (kept for compatibility with AnimatedIcon usages) ─────
const bgKeyframe = new Keyframe({
  0: { transform: [{ scale: INITIAL_SCALE_FACTOR }] },
  100: { transform: [{ scale: 1 }], easing: Easing.elastic(0.7) },
});

const iconKeyframe = new Keyframe({
  0: { transform: [{ scale: 1.3 }], opacity: 0 },
  40: { transform: [{ scale: 1.3 }], opacity: 0, easing: Easing.elastic(0.7) },
  100: { opacity: 1, transform: [{ scale: 1 }], easing: Easing.elastic(0.7) },
});

export function AnimatedIcon() {
  return (
    <View style={legacyStyles.iconContainer}>
      <Animated.View entering={bgKeyframe.duration(600)} style={legacyStyles.background} />
      <Animated.View entering={iconKeyframe.duration(600)} style={legacyStyles.imageContainer}>
        <ThemedText style={{ fontSize: 40 }}>⚡</ThemedText>
      </Animated.View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: 'rgba(60,135,247,0.25)',
    shadowColor: Palette.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 40,
  },
  logoContainer: {
    alignItems: 'center',
    gap: 16,
  },
  hexWrapper: {
    width: 110,
    height: 110,
    borderRadius: 28,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Palette.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 24,
    elevation: 12,
  },
  hexGradient: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.9,
  },
  hexEmoji: {
    fontSize: 52,
    color: '#ffffff',
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
  },
  wordmarkMain: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  wordmarkX: {
    fontSize: 36,
    fontWeight: '800',
    color: Palette.accentCyan,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.45)',
    letterSpacing: 0.3,
    fontWeight: '400',
  },
  pulseRing: {
    position: 'absolute',
    bottom: 120,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Palette.accent,
  },
  version: {
    position: 'absolute',
    bottom: 60,
    fontSize: 12,
    color: 'rgba(255,255,255,0.25)',
    letterSpacing: 1,
    fontWeight: '500',
  },
});

const legacyStyles = StyleSheet.create({
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 128,
    height: 128,
    zIndex: 100,
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    borderRadius: 40,
    experimental_backgroundImage: `linear-gradient(180deg, ${Palette.accent}, #0274DF)`,
    width: 128,
    height: 128,
    position: 'absolute',
  },
});
