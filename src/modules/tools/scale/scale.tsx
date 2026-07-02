import { Pressable, ScrollView, View } from 'react-native';

import { CustomKeypad } from '../custom-keypad/custom-keypad';
import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { Category, ScaleModuleProps } from './scale.type';
import { styles } from './scale.style';
import { useScaleModule } from './scale.hook';
import { UNITS } from './scale.util';

import { useTheme } from '@/hooks/use-theme';

export function ScaleModule({ onBack }: ScaleModuleProps) {
  const theme = useTheme();
  const {
    category,
    setCategory,
    fromUnit,
    toUnit,
    activeSide,
    setActiveSide,
    showSelector,
    setShowSelector,
    displayFromValue,
    displayToValue,
    handleKeyPress,
    handleBackspace,
    handleClear,
    handleSwap,
    toggleNegative,
    openPicker,
    selectUnit,
  } = useScaleModule();

  return (
    <ThemedView type="background" style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          Scale & Unit
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Category Selector Tabs */}
        <View
          style={[styles.tabBar, { backgroundColor: theme.backgroundElement }]}
        >
          {(['length', 'weight', 'temperature'] as Category[]).map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setCategory(cat)}
              style={[
                styles.tabItem,
                category === cat && [
                  styles.activeTabItem,
                  { backgroundColor: theme.backgroundSelected },
                ],
              ]}
            >
              <ThemedText
                type="smallBold"
                style={[
                  styles.tabText,
                  category === cat && { color: '#3c87f7' },
                ]}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </ThemedText>
            </Pressable>
          ))}
        </View>

        {/* Input Cards */}
        <View style={styles.cardContainer}>
          {/* FROM CARD */}
          <Pressable
            onPress={() => setActiveSide('from')}
            style={[
              styles.unitCard,
              {
                backgroundColor: theme.backgroundElement,
                borderColor: activeSide === 'from' ? '#3c87f7' : 'transparent',
                borderWidth: 2,
              },
            ]}
          >
            <View style={styles.cardRow}>
              <Pressable
                onPress={() => openPicker('from')}
                style={[
                  styles.pickerTrigger,
                  { backgroundColor: theme.backgroundSelected },
                ]}
              >
                <ThemedText type="smallBold" style={styles.unitCode}>
                  {fromUnit}
                </ThemedText>
                <ThemedText style={styles.chevron}>▼</ThemedText>
              </Pressable>
              <View style={styles.valueContainer}>
                <ThemedText
                  type="title"
                  numberOfLines={1}
                  style={styles.valueText}
                >
                  {displayFromValue}
                </ThemedText>
              </View>
            </View>
            <ThemedText
              type="small"
              themeColor="textSecondary"
              style={styles.unitName}
            >
              {UNITS[category].find((u: { code: string; name: string }) => u.code === fromUnit)?.name || ''}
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
            ]}
          >
            <ThemedText style={styles.swapIcon}>⇅</ThemedText>
          </Pressable>

          {/* TO CARD */}
          <Pressable
            onPress={() => setActiveSide('to')}
            style={[
              styles.unitCard,
              {
                backgroundColor: theme.backgroundElement,
                borderColor: activeSide === 'to' ? '#3c87f7' : 'transparent',
                borderWidth: 2,
              },
            ]}
          >
            <View style={styles.cardRow}>
              <Pressable
                onPress={() => openPicker('to')}
                style={[
                  styles.pickerTrigger,
                  { backgroundColor: theme.backgroundSelected },
                ]}
              >
                <ThemedText type="smallBold" style={styles.unitCode}>
                  {toUnit}
                </ThemedText>
                <ThemedText style={styles.chevron}>▼</ThemedText>
              </Pressable>
              <View style={styles.valueContainer}>
                <ThemedText
                  type="title"
                  numberOfLines={1}
                  style={styles.valueText}
                >
                  {displayToValue}
                </ThemedText>
              </View>
            </View>
            <ThemedText
              type="small"
              themeColor="textSecondary"
              style={styles.unitName}
            >
              {UNITS[category].find((u: { code: string; name: string }) => u.code === toUnit)?.name || ''}
            </ThemedText>
          </Pressable>
        </View>

        {/* Temperature +/- Toggle Button */}
        {category === 'temperature' && (
          <Pressable
            onPress={toggleNegative}
            style={({ pressed }) => [
              styles.negButton,
              {
                backgroundColor: theme.backgroundElement,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <ThemedText type="smallBold" style={styles.negButtonText}>
              +/- Toggle Negative
            </ThemedText>
          </Pressable>
        )}

        {/* Unit Selector Modal Overlay */}
        {showSelector.visible && (
          <ThemedView type="backgroundElement" style={styles.modalOverlay}>
            <View style={styles.modalHeader}>
              <ThemedText type="smallBold">Select Unit</ThemedText>
              <Pressable
                onPress={() =>
                  setShowSelector({ visible: false, side: 'from' })
                }
                style={styles.closeButton}
              >
                <ThemedText style={{ color: '#ff453a', fontWeight: 'bold' }}>
                  Close
                </ThemedText>
              </Pressable>
            </View>
            <ScrollView style={styles.modalScroll}>
              {UNITS[category].map((unit: { code: string; name: string }) => (
                <Pressable
                  key={unit.code}
                  onPress={() => selectUnit(unit.code)}
                  style={({ pressed }) => [
                    styles.modalItem,
                    {
                      backgroundColor: pressed
                        ? theme.backgroundSelected
                        : 'transparent',
                    },
                  ]}
                >
                  <View style={styles.modalDetails}>
                    <ThemedText type="default" style={{ fontWeight: 'bold' }}>
                      {unit.code}
                    </ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {unit.name}
                    </ThemedText>
                  </View>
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

export default ScaleModule;
