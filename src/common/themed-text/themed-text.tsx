import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor, TypeScale } from '@/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextType =
  | 'display'
  | 'title'
  | 'heading'
  | 'subheading'
  | 'default'     // body-equivalent (legacy)
  | 'subtitle'    // legacy alias
  | 'small'       // label-equivalent (legacy)
  | 'smallBold'
  | 'caption'
  | 'micro'
  | 'link'
  | 'linkPrimary'
  | 'code';

export type ThemedTextProps = TextProps & {
  type?: ThemedTextType;
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  return (
    <Text
      style={[
        { color: theme[themeColor ?? 'text'] },
        type === 'display'    && styles.display,
        type === 'title'      && styles.title,
        type === 'heading'    && styles.heading,
        type === 'subheading' && styles.subheading,
        type === 'default'    && styles.body,
        type === 'subtitle'   && styles.subtitle,
        type === 'small'      && styles.small,
        type === 'smallBold'  && styles.smallBold,
        type === 'caption'    && styles.caption,
        type === 'micro'      && styles.micro,
        type === 'link'       && styles.link,
        type === 'linkPrimary'&& styles.linkPrimary,
        type === 'code'       && styles.code,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  // ── New scale ──────────────────────────────────────────────────────────────
  display: {
    ...TypeScale.display,
  },
  heading: {
    ...TypeScale.heading,
  },
  subheading: {
    ...TypeScale.subheading,
  },
  caption: {
    ...TypeScale.caption,
  },
  micro: {
    ...TypeScale.micro,
  },

  // ── Existing / legacy variants (kept for backward compat) ─────────────────
  title: {
    ...TypeScale.title,
  },
  subtitle: {
    fontSize: 32,
    lineHeight: 44,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  body: {
    ...TypeScale.body,
    fontWeight: '500',
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  smallBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
  },
  link: {
    lineHeight: 30,
    fontSize: 14,
  },
  linkPrimary: {
    lineHeight: 30,
    fontSize: 14,
    color: '#3c87f7',
  },
  code: {
    fontFamily: Fonts?.mono ?? 'monospace',
    fontWeight: Platform.select({ android: '700' }) ?? '500',
    fontSize: 12,
  },
});
