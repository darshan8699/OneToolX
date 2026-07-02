import React from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './commodities.style';
import { CommoditiesProps } from './commodities.type';
import { useCommodities } from './commodities.hook';

import { useTheme } from '@/hooks/use-theme';

export function Commodities({ onBack }: CommoditiesProps) {
  const theme = useTheme();
  const {
    goldPrice,
    silverPrice,
    goldChange,
    silverChange,
    goldInput,
    setGoldInput,
    silverInput,
    setSilverInput,
    goldCost,
    silverCost,
  } = useCommodities();

  return (
    <ThemedView type="background" style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          Commodities
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* GOLD CARD */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={styles.cardTitleRow}>
            <ThemedText style={styles.cardIcon}>🟡</ThemedText>
            <ThemedText type="smallBold" style={styles.cardTitle}>
              Gold (24K / 10g)
            </ThemedText>
          </View>
          <View style={styles.priceRow}>
            <ThemedText style={styles.priceText}>
              ₹{goldPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </ThemedText>
            <ThemedText
              style={[
                styles.changeText,
                { color: goldChange >= 0 ? '#34c759' : '#ff453a' },
              ]}
            >
              {goldChange >= 0 ? '+' : ''}
              {goldChange.toFixed(2)}%
            </ThemedText>
          </View>
          <View style={styles.divider} />
          <ThemedText style={styles.calcTitle}>Calculate Gold Value</ThemedText>
          <View style={styles.calcRow}>
            <TextInput
              style={[
                styles.calcInput,
                {
                  borderColor: theme.backgroundSelected,
                  backgroundColor: theme.background,
                  color: theme.text,
                },
              ]}
              value={goldInput}
              onChangeText={setGoldInput}
              keyboardType="numeric"
              placeholder="Grams"
            />
            <ThemedText style={styles.calcLabel}>g = ₹{goldCost}</ThemedText>
          </View>
        </ThemedView>

        {/* SILVER CARD */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={styles.cardTitleRow}>
            <ThemedText style={styles.cardIcon}>🥈</ThemedText>
            <ThemedText type="smallBold" style={styles.cardTitle}>
              Silver (999 / 1kg)
            </ThemedText>
          </View>
          <View style={styles.priceRow}>
            <ThemedText style={styles.priceText}>
              ₹{silverPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </ThemedText>
            <ThemedText
              style={[
                styles.changeText,
                { color: silverChange >= 0 ? '#34c759' : '#ff453a' },
              ]}
            >
              {silverChange >= 0 ? '+' : ''}
              {silverChange.toFixed(2)}%
            </ThemedText>
          </View>
          <View style={styles.divider} />
          <ThemedText style={styles.calcTitle}>Calculate Silver Value</ThemedText>
          <View style={styles.calcRow}>
            <TextInput
              style={[
                styles.calcInput,
                {
                  borderColor: theme.backgroundSelected,
                  backgroundColor: theme.background,
                  color: theme.text,
                },
              ]}
              value={silverInput}
              onChangeText={setSilverInput}
              keyboardType="numeric"
              placeholder="Kilograms"
            />
            <ThemedText style={styles.calcLabel}>kg = ₹{silverCost}</ThemedText>
          </View>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

export default Commodities;
