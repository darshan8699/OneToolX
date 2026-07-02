import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './image.style';
import { ImageModuleProps } from './image.type';

import { useTheme } from '@/hooks/use-theme';

export function ImageModule({ onBack }: ImageModuleProps) {
  const theme = useTheme();
  const [activeFeature, setActiveFeature] = useState<'menu' | 'editor' | 'compress' | 'converter' | 'bg-remove'>('menu');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'editor':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Image Editor</ThemedText>
            <View style={styles.canvasMock}>
              <ThemedText style={styles.menuIcon}>🖼️</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Canvas Editor Viewfinder</ThemedText>
            </View>
            <View style={styles.row}>
              <Pressable style={[styles.button, { flex: 1 }]}><ThemedText style={styles.buttonText}>Crop</ThemedText></Pressable>
              <Pressable style={[styles.button, { flex: 1 }]}><ThemedText style={styles.buttonText}>Rotate</ThemedText></Pressable>
            </View>
          </View>
        );
      case 'compress':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Image Compressor</ThemedText>
            <View style={styles.canvasMock}>
              <ThemedText style={styles.menuIcon}>📉</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Drag & Drop Image to Compress</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Compress Image</ThemedText></Pressable>
          </View>
        );
      case 'converter':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Image Converter</ThemedText>
            <View style={styles.canvasMock}>
              <ThemedText style={styles.menuIcon}>🔄</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Select Formats (PNG, JPEG, WEBP)</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Convert Formats</ThemedText></Pressable>
          </View>
        );
      case 'bg-remove':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Background Remover</ThemedText>
            <View style={styles.canvasMock}>
              <ThemedText style={styles.menuIcon}>✂️</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">AI Segment Background Remover</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Remove Background</ThemedText></Pressable>
          </View>
        );
      default:
        return (
          <View style={styles.menuGrid}>
            <Pressable
              onPress={() => setActiveFeature('editor')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>🎨</ThemedText>
              <ThemedText style={styles.menuText}>Editor</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('compress')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>📉</ThemedText>
              <ThemedText style={styles.menuText}>Compress</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('converter')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>🔄</ThemedText>
              <ThemedText style={styles.menuText}>Converter</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('bg-remove')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>✂️</ThemedText>
              <ThemedText style={styles.menuText}>BG Remove</ThemedText>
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
          Image Tool
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderFeature()}
      </ScrollView>
    </ThemedView>
  );
}

export default ImageModule;
