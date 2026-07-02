import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './pdf.style';
import { PdfModuleProps } from './pdf.type';

import { useTheme } from '@/hooks/use-theme';

export function PdfModule({ onBack }: PdfModuleProps) {
  const theme = useTheme();
  const [activeFeature, setActiveFeature] = useState<'menu' | 'merge' | 'split' | 'add' | 'edit' | 'create'>('menu');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'merge':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>PDF Merger</ThemedText>
            <View style={styles.pdfMock}>
              <ThemedText style={styles.menuIcon}>📄+📄</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Select PDFs to combine</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Merge PDFs</ThemedText></Pressable>
          </View>
        );
      case 'split':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>PDF Splitter</ThemedText>
            <View style={styles.pdfMock}>
              <ThemedText style={styles.menuIcon}>✂️</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Specify page range to split</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Split PDF</ThemedText></Pressable>
          </View>
        );
      case 'add':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Add Pages</ThemedText>
            <View style={styles.pdfMock}>
              <ThemedText style={styles.menuIcon}>➕</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Insert blank or external sheets</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Insert Pages</ThemedText></Pressable>
          </View>
        );
      case 'edit':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Edit Pages</ThemedText>
            <View style={styles.pdfMock}>
              <ThemedText style={styles.menuIcon}>📝</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Rotate, reorder, or delete sheets</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Apply Edits</ThemedText></Pressable>
          </View>
        );
      case 'create':
        return (
          <View style={styles.featureContainer}>
            <ThemedText type="subtitle" style={styles.featureTitle}>Create PDF</ThemedText>
            <View style={styles.pdfMock}>
              <ThemedText style={styles.menuIcon}>✍️</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Convert rich text or docs to PDF</ThemedText>
            </View>
            <Pressable style={styles.button}><ThemedText style={styles.buttonText}>Generate PDF</ThemedText></Pressable>
          </View>
        );
      default:
        return (
          <View style={styles.menuGrid}>
            <Pressable
              onPress={() => setActiveFeature('merge')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>📑</ThemedText>
              <ThemedText style={styles.menuText}>Merger</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('split')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>✂️</ThemedText>
              <ThemedText style={styles.menuText}>Split</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('add')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>➕</ThemedText>
              <ThemedText style={styles.menuText}>Add Pages</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('edit')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>📝</ThemedText>
              <ThemedText style={styles.menuText}>Edit Pages</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setActiveFeature('create')}
              style={[styles.menuButton, { backgroundColor: theme.backgroundElement }]}
            >
              <ThemedText style={styles.menuIcon}>✍️</ThemedText>
              <ThemedText style={styles.menuText}>Create PDF</ThemedText>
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
          PDF Tool
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderFeature()}
      </ScrollView>
    </ThemedView>
  );
}

export default PdfModule;
