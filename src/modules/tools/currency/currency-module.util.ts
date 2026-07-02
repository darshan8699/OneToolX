export const DEFAULT_EXCHANGE_RATES: Record<string, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 156.40,
  INR: 83.50,
  AUD: 1.51,
  CAD: 1.37,
};

export const CURRENCY_DETAILS: Record<string, { name: string; symbol: string; flag: string }> = {
  USD: { name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  EUR: { name: 'Euro', symbol: '€', flag: '🇪🇺' },
  GBP: { name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  JPY: { name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  INR: { name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  AUD: { name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
  CAD: { name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
};

export const convertCurrency = (
  inputValue: string,
  fromCurrency: string,
  toCurrency: string,
  activeSide: 'from' | 'to',
  rates: Record<string, number>
): string => {
  if (!inputValue || isNaN(parseFloat(inputValue))) return '0';

  const val = parseFloat(inputValue);
  if (activeSide === 'from') {
    const valueInUSD = val / rates[fromCurrency];
    const converted = valueInUSD * rates[toCurrency];
    return Number(converted.toFixed(2)).toString();
  } else {
    const valueInUSD = val / rates[toCurrency];
    const converted = valueInUSD * rates[fromCurrency];
    return Number(converted.toFixed(2)).toString();
  }
};
