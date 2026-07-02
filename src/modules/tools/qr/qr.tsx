import React from 'react';
import { Animated, Image, Pressable, TextInput, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './qr.style';
import { QrModuleProps } from './qr.type';
import { useQr } from './qr.hook';

import { useTheme } from '@/hooks/use-theme';

export function QrModule({ onBack }: QrModuleProps) {
  const theme = useTheme();
  const {
    activeTab,
    setActiveTab,
    text,
    setText,
    qrUrl,
    scanAnim,
    handleGenerate,
  } = useQr();

  return (
    <ThemedView type="background" style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          QR Tool
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      {/* Tabs */}
      <ThemedView type="backgroundElement" style={styles.tabBar}>
        <Pressable
          onPress={() => setActiveTab('generate')}
          style={[
            styles.tabButton,
            activeTab === 'generate' && { backgroundColor: theme.backgroundSelected },
          ]}
        >
          <ThemedText
            style={[
              styles.tabText,
              { color: activeTab === 'generate' ? '#3c87f7' : theme.textSecondary },
            ]}
          >
            Generate
          </ThemedText>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('scan')}
          style={[
            styles.tabButton,
            activeTab === 'scan' && { backgroundColor: theme.backgroundSelected },
          ]}
        >
          <ThemedText
            style={[
              styles.tabText,
              { color: activeTab === 'scan' ? '#3c87f7' : theme.textSecondary },
            ]}
          >
            Scan QR
          </ThemedText>
        </Pressable>
      </ThemedView>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'generate' ? (
          <View style={{ width: '100%', alignItems: 'center' }}>
            <TextInput
              style={[
                styles.input,
                {
                  borderColor: theme.backgroundSelected,
                  color: theme.text,
                  backgroundColor: theme.backgroundElement,
                },
              ]}
              value={text}
              onChangeText={setText}
              placeholder="Enter text or URL"
              placeholderTextColor={theme.textSecondary}
            />
            <Pressable onPress={handleGenerate} style={styles.button}>
              <ThemedText style={styles.buttonText}>Generate QR Code</ThemedText>
            </Pressable>

            {qrUrl ? (
              <ThemedView type="backgroundElement" style={styles.qrContainer}>
                <Image source={{ uri: qrUrl }} style={styles.qrImage} />
              </ThemedView>
            ) : null}
          </View>
        ) : (
          <View style={styles.scannerContainer}>
            <View style={[styles.viewfinder, { backgroundColor: theme.backgroundElement }]}>
              <Animated.View
                style={[
                  styles.scanBar,
                  {
                    transform: [{ translateY: scanAnim }],
                  },
                ]}
              />
              <ThemedText type="small" themeColor="textSecondary">
                Align QR Code here
              </ThemedText>
            </View>
            <ThemedText type="small" themeColor="textSecondary" style={styles.scannerText}>
              Camera permission is simulated in offline environment. Place a QR code in the viewport to scan.
            </ThemedText>
          </View>
        )}
      </View>
    </ThemedView>
  );
}

export default QrModule;
