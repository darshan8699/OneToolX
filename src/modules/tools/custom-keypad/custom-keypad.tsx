import React from 'react';
import { Pressable, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './custom-keypad.style';
import { CustomKeypadProps } from './custom-keypad.type';

import { useTheme } from '@/hooks/use-theme';

export function CustomKeypad({ onKeyPress, onBackspace, onClear }: CustomKeypadProps) {
  const theme = useTheme();

  const keys = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['.', '0', '⌫'],
  ];

  const handlePress = (key: string) => {
    if (key === '⌫') {
      onBackspace();
    } else {
      onKeyPress(key);
    }
  };

  return (
    <ThemedView type="background" style={styles.container}>
      {keys.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key) => (
            <Pressable
              key={key}
              onPress={() => handlePress(key)}
              onLongPress={key === '⌫' ? onClear : undefined}
              style={({ pressed }) => [
                styles.keyButton,
                {
                  backgroundColor: pressed
                    ? theme.backgroundSelected
                    : theme.backgroundElement,
                },
              ]}>
              <ThemedText
                type="subtitle"
                style={[
                  styles.keyText,
                  key === '⌫' && { color: '#ff453a' }, // Accent color for delete
                ]}>
                {key}
              </ThemedText>
            </Pressable>
          ))}
        </View>
      ))}
    </ThemedView>
  );
}
export default CustomKeypad;
