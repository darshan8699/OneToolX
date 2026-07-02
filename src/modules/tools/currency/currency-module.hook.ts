import { useState, useEffect } from 'react';
import { DEFAULT_EXCHANGE_RATES, convertCurrency } from './currency-module.util';

export function useCurrencyModule() {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [inputValue, setInputValue] = useState('1');
  const [activeSide, setActiveSide] = useState<'from' | 'to'>('from');
  const [showSelector, setShowSelector] = useState<{ visible: boolean; side: 'from' | 'to' }>({
    visible: false,
    side: 'from',
  });

  const [rates, setRates] = useState<Record<string, number>>(DEFAULT_EXCHANGE_RATES);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [isLive, setIsLive] = useState(false);

  const fetchLiveRates = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD');
      const data = await response.json();
      if (data && data.rates) {
        const newRates: Record<string, number> = {
          USD: data.rates.USD || 1.0,
          EUR: data.rates.EUR || 0.92,
          GBP: data.rates.GBP || 0.79,
          JPY: data.rates.JPY || 156.40,
          INR: data.rates.INR || 83.50,
          AUD: data.rates.AUD || 1.51,
          CAD: data.rates.CAD || 1.37,
        };
        setRates(newRates);
        setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        setIsLive(true);
      }
    } catch (error) {
      console.warn('Error fetching live rates:', error);
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveRates();
  }, []);

  const displayFromValue = activeSide === 'from' ? inputValue : convertCurrency(inputValue, fromCurrency, toCurrency, activeSide, rates);
  const displayToValue = activeSide === 'to' ? inputValue : convertCurrency(inputValue, fromCurrency, toCurrency, activeSide, rates);

  const handleKeyPress = (char: string) => {
    setInputValue((prev) => {
      if (prev === '0' && char !== '.') return char;
      if (char === '.' && prev.includes('.')) return prev;
      return prev + char;
    });
  };

  const handleBackspace = () => {
    setInputValue((prev) => {
      if (prev.length <= 1) return '0';
      return prev.slice(0, -1);
    });
  };

  const handleClear = () => {
    setInputValue('0');
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    if (activeSide === 'from') {
      setInputValue(displayToValue);
    } else {
      setInputValue(displayFromValue);
    }
  };

  const openCurrencyPicker = (side: 'from' | 'to') => {
    setShowSelector({ visible: true, side });
  };

  const selectCurrency = (code: string) => {
    if (showSelector.side === 'from') {
      if (code === toCurrency) {
        handleSwap();
      } else {
        setFromCurrency(code);
      }
    } else {
      if (code === fromCurrency) {
        handleSwap();
      } else {
        setToCurrency(code);
      }
    }
    setShowSelector({ visible: false, side: 'from' });
  };

  return {
    fromCurrency,
    toCurrency,
    inputValue,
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
  };
}
