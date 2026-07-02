import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

import { ThemedText } from '@/common/themed-text';
import { ThemedView } from '@/common/themed-view';
import { styles } from './calculator.style';
import { CalculatorProps } from './calculator.type';

import { useTheme } from '@/hooks/use-theme';

export function Calculator({ onBack }: CalculatorProps) {
  const theme = useTheme();
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('0');
  const [isCalculated, setIsCalculated] = useState(false);

  const keys = [
    ['C', '(', ')', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['+/-', '0', '.', '='],
  ];

  const handlePress = (key: string) => {
    if (key === 'C') {
      setExpr('');
      setResult('0');
      setIsCalculated(false);
    } else if (key === '=') {
      try {
        if (!expr) return;
        // Simple evaluation logic safely
        // Replace visual symbols with evaluation symbols
        const cleanExpr = expr.replace(/×/g, '*').replace(/÷/g, '/');
        // Standard safe expression evaluator
        const evalResult = Function(`"use strict"; return (${cleanExpr})`)();
        if (evalResult !== undefined && !isNaN(evalResult)) {
          setResult(Number(Number(evalResult).toFixed(6)).toString());
          setIsCalculated(true);
        } else {
          setResult('Error');
        }
      } catch (e) {
        setResult('Error');
      }
    } else if (key === '+/-') {
      if (expr.startsWith('-')) {
        setExpr(expr.slice(1));
      } else {
        setExpr('-' + expr);
      }
    } else {
      if (isCalculated) {
        setExpr(key);
        setIsCalculated(false);
      } else {
        setExpr((prev) => prev + key);
      }
    }
  };

  return (
    <ThemedView type="background" style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          Calculator
        </ThemedText>
        <View style={{ width: 60 }} />
      </View>

      {/* Screen Display */}
      <ThemedView type="backgroundElement" style={styles.displayContainer}>
        <ThemedText type="default" style={styles.expressionText}>
          {expr || ' '}
        </ThemedText>
        <ThemedText type="title" style={styles.resultText}>
          {result}
        </ThemedText>
      </ThemedView>

      {/* Keypad */}
      <View style={styles.keypadContainer}>
        {keys.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((key) => {
              const isOperator = ['/', '*', '-', '+', '='].includes(key);
              const isClear = key === 'C';
              const buttonColor = isOperator
                ? '#3c87f7'
                : isClear
                ? '#ff453a'
                : theme.backgroundElement;
              const textColor = isOperator || isClear ? '#ffffff' : theme.text;

              return (
                <Pressable
                  key={key}
                  onPress={() => handlePress(key)}
                  style={({ pressed }) => [
                    styles.keyButton,
                    {
                      backgroundColor: pressed ? theme.backgroundSelected : buttonColor,
                    },
                  ]}
                >
                  <ThemedText style={[styles.keyText, { color: textColor }]}>
                    {key}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </ThemedView>
  );
}

export default Calculator;
