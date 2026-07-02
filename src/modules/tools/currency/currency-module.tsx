import React from 'react';
import { Pressable, View, ScrollView, ActivityIndicator } from 'react-native';

import { CustomKeypad } from '../custom-keypad/custom-keypad';
import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { CurrencyModuleProps } from './currency-module.type';
import { styles } from './currency-module.style';
import { useCurrencyModule } from './currency-module.hook';
import { CURRENCY_DETAILS } from './currency-module.util';

import { useTheme } from '@/hooks/use-theme';

export function CurrencyModule({ onBack }: CurrencyModuleProps) {
  const theme = useTheme();
  const {
    fromCurrency,
    toCurrency,
    activeSide,
    setActiveSide,
    showSelector,
    setShowSelector,
    rates,
    loading,
    lastUpdated,
    isLive,
    fetchLiveRates,
    displayFromValue,
    displayToValue,
    handleKeyPress,
    handleBackspace,
    handleClear,
    handleSwap,
    openCurrencyPicker,
    selectCurrency,
  } = useCurrencyModule();

  return (
    <ThemedView type="background" style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          Currency
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {/* Converter Cards */}
        <View style={styles.cardContainer}>
          {/* FROM CARD */}
          <Pressable
            onPress={() => setActiveSide('from')}
            style={[
              styles.currencyCard,
              {
                backgroundColor: theme.backgroundElement,
                borderColor: activeSide === 'from' ? '#3c87f7' : 'transparent',
                borderWidth: 2,
              },
            ]}>
            <View style={styles.cardRow}>
              <Pressable
                onPress={() => openCurrencyPicker('from')}
                style={[styles.pickerTrigger, { backgroundColor: theme.backgroundSelected }]}>
                <ThemedText style={styles.flagText}>
                  {CURRENCY_DETAILS[fromCurrency].flag}
                </ThemedText>
                <ThemedText type="smallBold" style={styles.currencyCode}>
                  {fromCurrency}
                </ThemedText>
                <ThemedText style={styles.chevron}>▼</ThemedText>
              </Pressable>
              <View style={styles.valueContainer}>
                <ThemedText style={styles.symbolText}>
                  {CURRENCY_DETAILS[fromCurrency].symbol}
                </ThemedText>
                <ThemedText type="title" numberOfLines={1} style={styles.valueText}>
                  {displayFromValue}
                </ThemedText>
              </View>
            </View>
            <ThemedText type="small" themeColor="textSecondary" style={styles.currencyName}>
              {CURRENCY_DETAILS[fromCurrency].name}
            </ThemedText>
          </Pressable>

          {/* SWAP BUTTON */}
          <Pressable
            onPress={handleSwap}
            style={({ pressed }) => [
              styles.swapButton,
              {
                backgroundColor: theme.backgroundSelected,
                opacity: pressed ? 0.8 : 1,
              },
            ]}>
            <ThemedText style={styles.swapIcon}>⇅</ThemedText>
          </Pressable>

          {/* TO CARD */}
          <Pressable
            onPress={() => setActiveSide('to')}
            style={[
              styles.currencyCard,
              {
                backgroundColor: theme.backgroundElement,
                borderColor: activeSide === 'to' ? '#3c87f7' : 'transparent',
                borderWidth: 2,
              },
            ]}>
            <View style={styles.cardRow}>
              <Pressable
                onPress={() => openCurrencyPicker('to')}
                style={[styles.pickerTrigger, { backgroundColor: theme.backgroundSelected }]}>
                <ThemedText style={styles.flagText}>
                  {CURRENCY_DETAILS[toCurrency].flag}
                </ThemedText>
                <ThemedText type="smallBold" style={styles.currencyCode}>
                  {toCurrency}
                </ThemedText>
                <ThemedText style={styles.chevron}>▼</ThemedText>
              </Pressable>
              <View style={styles.valueContainer}>
                <ThemedText style={styles.symbolText}>
                  {CURRENCY_DETAILS[toCurrency].symbol}
                </ThemedText>
                <ThemedText type="title" numberOfLines={1} style={styles.valueText}>
                  {displayToValue}
                </ThemedText>
              </View>
            </View>
            <ThemedText type="small" themeColor="textSecondary" style={styles.currencyName}>
              {CURRENCY_DETAILS[toCurrency].name}
            </ThemedText>
          </Pressable>
        </View>

        {/* Exchange Rate Info & Refresh Button */}
        <View style={styles.rateInfoContainer}>
          <View style={styles.rateInfoRow}>
            <ThemedText type="small" themeColor="textSecondary">
              1 {fromCurrency} = {(rates[toCurrency] / rates[fromCurrency]).toFixed(4)} {toCurrency}
            </ThemedText>
            <Pressable onPress={fetchLiveRates} disabled={loading} style={styles.refreshButton}>
              {loading ? (
                <ActivityIndicator size="small" color="#3c87f7" />
              ) : (
                <ThemedText style={styles.refreshIcon}>🔄</ThemedText>
              )}
            </Pressable>
          </View>
          <ThemedText type="code" style={styles.liveStatusText}>
            {loading
              ? 'Updating rates...'
              : isLive
              ? `Rates: Live (updated ${lastUpdated})`
              : 'Rates: Offline (using defaults)'}
          </ThemedText>
        </View>

        {/* Currency Picker Modal Overlay */}
        {showSelector.visible && (
          <ThemedView type="backgroundElement" style={styles.modalOverlay}>
            <View style={styles.modalHeader}>
              <ThemedText type="smallBold">Select Currency</ThemedText>
              <Pressable
                onPress={() => setShowSelector({ visible: false, side: 'from' })}
                style={styles.closeButton}>
                <ThemedText style={{ color: '#ff453a', fontWeight: 'bold' }}>Close</ThemedText>
              </Pressable>
            </View>
            <ScrollView style={styles.modalScroll}>
              {Object.keys(CURRENCY_DETAILS).map((code) => (
                <Pressable
                  key={code}
                  onPress={() => selectCurrency(code)}
                  style={({ pressed }) => [
                    styles.modalItem,
                    {
                      backgroundColor: pressed ? theme.backgroundSelected : 'transparent',
                    },
                  ]}>
                  <ThemedText style={styles.modalFlag}>{CURRENCY_DETAILS[code].flag}</ThemedText>
                  <View style={styles.modalDetails}>
                    <ThemedText type="default">{code}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {CURRENCY_DETAILS[code].name}
                    </ThemedText>
                  </View>
                  <ThemedText type="default" style={styles.modalSymbol}>
                    {CURRENCY_DETAILS[code].symbol}
                  </ThemedText>
                </Pressable>
              ))}
            </ScrollView>
          </ThemedView>
        )}

        {/* Keypad */}
        {!showSelector.visible && (
          <CustomKeypad
            onKeyPress={handleKeyPress}
            onBackspace={handleBackspace}
            onClear={handleClear}
          />
        )}
      </ScrollView>
    </ThemedView>
  );
}

export default CurrencyModule;
