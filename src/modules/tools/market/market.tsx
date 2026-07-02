import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './market.style';
import { MarketProps } from './market.type';
import { useMarket } from './market.hook';
import { getSparklineData } from './market.util';

export function Market({ onBack }: MarketProps) {
  const { sensex, nifty, btc } = useMarket();

  const renderSparkline = (change: number) => {
    const isPositive = change >= 0;
    const color = isPositive ? '#34c759' : '#ff453a';
    const data = getSparklineData(isPositive);

    return (
      <ThemedView type="background" style={styles.chartContainer}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 40, gap: 4 }}>
          {data.map((h, i) => (
            <View
              key={i}
              style={{
                width: 12,
                height: h * 0.5,
                backgroundColor: color,
                borderRadius: 2,
                opacity: 0.4 + (i / 10) * 0.6,
              }}
            />
          ))}
        </View>
        <ThemedText type="small" themeColor="textSecondary" style={styles.chartLabel}>
          Live 24h Trend (Simulated)
        </ThemedText>
      </ThemedView>
    );
  };

  return (
    <ThemedView type="background" style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          Markets
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* SENSEX CARD */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={styles.cardHeader}>
            <ThemedText type="smallBold" style={styles.cardTitle}>
              BSE SENSEX
            </ThemedText>
            <ThemedText
              style={[
                styles.changeText,
                { color: sensex.change >= 0 ? '#34c759' : '#ff453a' },
              ]}
            >
              {sensex.change >= 0 ? '+' : ''}
              {sensex.change.toFixed(2)}%
            </ThemedText>
          </View>
          <ThemedText style={styles.priceText}>
            {sensex.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </ThemedText>
          {renderSparkline(sensex.change)}
        </ThemedView>

        {/* NIFTY 50 CARD */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={styles.cardHeader}>
            <ThemedText type="smallBold" style={styles.cardTitle}>
              NSE NIFTY 50
            </ThemedText>
            <ThemedText
              style={[
                styles.changeText,
                { color: nifty.change >= 0 ? '#34c759' : '#ff453a' },
              ]}
            >
              {nifty.change >= 0 ? '+' : ''}
              {nifty.change.toFixed(2)}%
            </ThemedText>
          </View>
          <ThemedText style={styles.priceText}>
            {nifty.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </ThemedText>
          {renderSparkline(nifty.change)}
        </ThemedView>

        {/* BITCOIN CARD */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={styles.cardHeader}>
            <ThemedText type="smallBold" style={styles.cardTitle}>
              Bitcoin (BTC-USD)
            </ThemedText>
            <ThemedText
              style={[
                styles.changeText,
                { color: btc.change >= 0 ? '#34c759' : '#ff453a' },
              ]}
            >
              {btc.change >= 0 ? '+' : ''}
              {btc.change.toFixed(2)}%
            </ThemedText>
          </View>
          <ThemedText style={styles.priceText}>
            ${btc.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </ThemedText>
          {renderSparkline(btc.change)}
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

export default Market;
