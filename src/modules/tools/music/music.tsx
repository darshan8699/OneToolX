import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './music.style';
import { MusicModuleProps } from './music.type';

import { useTheme } from '@/hooks/use-theme';

export function MusicModule({ onBack }: MusicModuleProps) {
  const theme = useTheme();
  const [activeFeature, setActiveFeature] = useState<'menu' | 'jointer' | 'trim' | 'converter'>('menu');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'jointer':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Audio Jointer</ThemedText>
            <View style={styles.waveformMock}>
              <ThemedText style={styles.menuIcon}>🎵+🎵</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Timeline Tracks Merger View</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Merge Tracks</ThemedText></Pressable>
          </View>
        );
      case 'trim':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Audio Trimmer</ThemedText>
            <View style={styles.waveformMock}>
              <View style={{ flexDirection: 'row', gap: 4, height: 60, alignItems: 'center' }}>
                {[30, 50, 40, 60, 30, 45, 55, 30, 50, 40, 20].map((h, i) => (
                  <View key={i} style={{ width: 6, height: h, backgroundColor: '#3c87f7', opacity: i > 2 && i < 8 ? 1 : 0.4 }} />
                ))}
              </View>
              <ThemedText type="small" themeColor="textSecondary">Drag sliders to trim audio</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Trim Audio</ThemedText></Pressable>
          </View>
        );
      case 'converter':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Audio Converter</ThemedText>
            <View style={styles.waveformMock}>
              <ThemedText style={styles.menuIcon}>🔄</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Select Formats (MP3, WAV, AAC, FLAC)</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Convert Audio</ThemedText></Pressable>
          </View>
        );
      default:
        return (
          <View style={styles.menuGrid}>
            <Pressable
              onPress={() => setActiveFeature('jointer')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>🔀</ThemedText>
              <ThemedText style={styles.menuText}>Jointer</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('trim')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>✂️</ThemedText>
              <ThemedText style={styles.menuText}>Trim</ThemedText>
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
          Music Tool
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderFeature()}
      </ScrollView>
    </ThemedView>
  );
}

export default MusicModule;
