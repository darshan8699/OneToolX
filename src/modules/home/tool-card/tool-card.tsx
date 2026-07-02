import { Pressable } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

import { ThemedText } from '@/common/themed-text';
import { useTheme } from '@/hooks/use-theme';
import { Palette } from '@/theme';

import { styles } from './tool-card.style';
import { ToolCardProps } from './tool-card.type';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ToolCard({
  title,
  description,
  emoji,
  accentColor,
  onPress,
  disabled = false,
  index = 0,
}: ToolCardProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (disabled) return;
    scale.value = withSpring(0.94, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    if (disabled) return;
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  // Build gradient colours for the top band from the accentColor
  const topGradientStart = accentColor ?? 'rgba(60,135,247,0.25)';
  // Slightly more opaque version for gradient end
  const topGradientEnd = 'transparent';

  return (
    <AnimatedPressable
      entering={FadeInDown.delay(index * 45).springify().damping(14)}
      onPress={!disabled ? onPress : undefined}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: disabled ? 'rgba(128,128,128,0.15)' : theme.border,
          opacity: disabled ? 0.55 : 1,
        },
        animatedStyle,
      ]}
    >
      {/* Gradient top band */}
      <LinearGradient
        colors={[topGradientStart, topGradientEnd]}
        style={styles.gradientBand}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      {/* Emoji icon */}
      <ThemedText style={styles.emoji}>{emoji}</ThemedText>

      {/* Text content */}
      <ThemedText style={[styles.title, { color: theme.text }]} numberOfLines={1}>
        {title}
      </ThemedText>

      <ThemedText
        style={[styles.description, { color: theme.textSecondary }]}
        numberOfLines={2}
      >
        {description}
      </ThemedText>

      {/* Subtle corner glow only for non-disabled cards */}
      {!disabled && (
        <Animated.View
          style={[
            styles.cornerGlow,
            { backgroundColor: topGradientStart },
          ]}
        />
      )}
    </AnimatedPressable>
  );
}

export default ToolCard;
