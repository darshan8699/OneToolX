import { useEffect } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { ThemedText } from '@/common/themed-text';
import { Palette } from '@/theme';
import { useTheme } from '@/hooks/use-theme';

import { useHeaderTicker } from './header.hook';
import { styles } from './header.style';
import { HeaderProps } from './header.type';

export function Header({}: HeaderProps) {
  const theme = useTheme();
  const { items, hasUnread, handleNotificationPress } = useHeaderTicker();

  // ── Notification bell wiggle ──────────────────────────────────────────────
  const wiggle = useSharedValue(0);

  useEffect(() => {
    if (hasUnread) {
      wiggle.value = withRepeat(
        withDelay(
          4000,
          withSequence(
            withTiming(-15, { duration: 80 }),
            withTiming(15,  { duration: 80 }),
            withTiming(-15, { duration: 80 }),
            withTiming(15,  { duration: 80 }),
            withTiming(0,   { duration: 80 }),
          ),
        ),
        -1,
        false,
      );
    } else {
      wiggle.value = withTiming(0);
    }
  }, [hasUnread, wiggle]);

  const bellStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${wiggle.value}deg` }],
  }));

  // ── Time-based greeting ───────────────────────────────────────────────────
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning 👋'
    : hour < 17 ? 'Good afternoon ☀️'
    : 'Good evening 🌙';

  return (
    <View style={styles.heroSection}>

      {/* ── Top bar ───────────────────────────────────────────── */}
      <View style={styles.topBar}>

        {/* Left: OTX logo badge */}
        <View style={[styles.logoBadge, { borderColor: Palette.borderAccent }]}>
          <ThemedText style={styles.logoBadgeText}>
            <ThemedText style={[styles.logoBadgeText, { color: '#fff' }]}>OT</ThemedText>
            <ThemedText style={[styles.logoBadgeText, { color: Palette.accentCyan }]}>X</ThemedText>
          </ThemedText>
        </View>

        {/* Right: notification + avatar */}
        <View style={styles.topBarRight}>
          {/* Notification bell */}
          <Pressable
            onPress={handleNotificationPress}
            style={[styles.iconBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Animated.Text style={[styles.iconBtnText, bellStyle]}>🔔</Animated.Text>
            {hasUnread && <View style={styles.badge} />}
          </Pressable>

          {/* Avatar */}
          <View style={[styles.avatar, { backgroundColor: Palette.accent }]}>
            <ThemedText style={styles.avatarInitial}>D</ThemedText>
          </View>
        </View>
      </View>

      {/* ── Greeting ──────────────────────────────────────────── */}
      <View style={styles.greetingBlock}>
        <ThemedText style={styles.greetingLabel} themeColor="textSecondary">
          {greeting}
        </ThemedText>
        <ThemedText type="title" style={styles.greetingName}>
          OneToolX
        </ThemedText>
      </View>

      {/* ── Live ticker (horizontal scroll) ──────────────────── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tickerScroll}
      >
        {items.map((item) => {
          const isPositive = item.change >= 0;
          const changeColor = isPositive ? Palette.success : Palette.danger;
          const arrow = isPositive ? '▲' : '▼';

          return (
            <View
              key={item.id}
              style={[
                styles.tickerPill,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <ThemedText style={styles.tickerIcon}>{item.icon}</ThemedText>
              <View>
                <ThemedText style={styles.tickerName} themeColor="textSecondary">
                  {item.name}
                </ThemedText>
                <View style={styles.tickerValueRow}>
                  <ThemedText style={styles.tickerPrice}>
                    {item.prefix}
                    {item.price.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                    {item.suffix}
                  </ThemedText>
                  <ThemedText style={[styles.tickerChange, { color: changeColor }]}>
                    {' '}{arrow} {Math.abs(item.change).toFixed(2)}%
                  </ThemedText>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

    </View>
  );
}

export default Header;
