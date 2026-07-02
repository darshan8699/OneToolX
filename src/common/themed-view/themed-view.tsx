import { View, type ViewProps } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { ThemeColor } from '@/theme';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  /** Maps directly to a ThemeColor token (e.g. 'background', 'surface', 'surfaceAlt', 'backgroundElement') */
  type?: ThemeColor;
};

export function ThemedView({
  style,
  lightColor,
  darkColor,
  type,
  ...otherProps
}: ThemedViewProps) {
  const theme = useTheme();

  // Allow a raw override color, else use the theme token, else fall back to 'background'
  const bg = theme[type ?? 'background'];

  return (
    <View
      style={[{ backgroundColor: bg }, style]}
      {...otherProps}
    />
  );
}
