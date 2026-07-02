import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './file.style';
import { FileModuleProps } from './file.type';

import { useTheme } from '@/hooks/use-theme';

export function FileModule({ onBack }: FileModuleProps) {
  const theme = useTheme();
  const [activeFeature, setActiveFeature] = useState<'menu' | 'open' | 'converter'>('menu');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'open':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Open File</ThemedText>
            <View style={styles.boxMock}>
              <ThemedText style={styles.menuIcon}>📂</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Select a file to preview inline</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Choose File</ThemedText></Pressable>
          </View>
        );
      case 'converter':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>File Converter</ThemedText>
            <View style={styles.boxMock}>
              <ThemedText style={styles.menuIcon}>🔄</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Convert between TXT, JSON, CSV, PDF</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Select Files</ThemedText></Pressable>
          </View>
        );
      default:
        return (
          <View style={styles.menuGrid}>
            <Pressable
              onPress={() => setActiveFeature('open')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>📂</ThemedText>
              <ThemedText style={styles.menuText}>Open File</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('converter')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>🔄</ThemedText>
              <ThemedText style={styles.menuText}>Converter</ThemedText>
            </Pressable>
          </View>
        );
    }
  };

  const handleBack = () => {
    if (activeFeature !== 'menu') {
      setActiveFeature('menu');
    } else {
      onBack();
    }
  };

  return (
    <ThemedView type="background" style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={handleBack} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          File Tool
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderFeature()}
      </ScrollView>
    </ThemedView>
  );
}

export default FileModule;
