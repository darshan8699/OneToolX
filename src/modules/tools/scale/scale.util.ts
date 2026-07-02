import { Category } from './scale.type';

export const UNITS: Record<Category, { code: string; name: string }[]> = {
  length: [
    { code: 'm', name: 'Meters' },
    { code: 'km', name: 'Kilometers' },
    { code: 'mi', name: 'Miles' },
    { code: 'ft', name: 'Feet' },
  ],
  weight: [
    { code: 'kg', name: 'Kilograms' },
    { code: 'g', name: 'Grams' },
    { code: 'lbs', name: 'Pounds' },
    { code: 'oz', name: 'Ounces' },
  ],
  temperature: [
    { code: 'C', name: 'Celsius (°C)' },
    { code: 'F', name: 'Fahrenheit (°F)' },
    { code: 'K', name: 'Kelvin (K)' },
  ],
};

const LENGTH_FACTORS: Record<string, number> = {
  m: 1.0,
  km: 1000.0,
  mi: 1609.344,
  ft: 0.3048,
};

const WEIGHT_FACTORS: Record<string, number> = {
  kg: 1.0,
  g: 0.001,
  lbs: 0.45359237,
  oz: 0.028349523125,
};

const convertLength = (val: number, from: string, to: string) => {
  const meters = val * LENGTH_FACTORS[from];
  return meters / LENGTH_FACTORS[to];
};

const convertWeight = (val: number, from: string, to: string) => {
  const kgs = val * WEIGHT_FACTORS[from];
  return kgs / WEIGHT_FACTORS[to];
};

const convertTemperature = (val: number, from: string, to: string) => {
  if (from === to) return val;
  let celsius = val;

  if (from === 'F') {
    celsius = ((val - 32) * 5) / 9;
  } else if (from === 'K') {
    celsius = val - 273.15;
  }

  if (to === 'C') {
    return celsius;
  } else if (to === 'F') {
    return (celsius * 9) / 5 + 32;
  } else if (to === 'K') {
    return celsius + 273.15;
  }
  return val;
};

export const getConvertedScaleValue = (
  inputValue: string,
  fromUnit: string,
  toUnit: string,
  activeSide: 'from' | 'to',
  category: Category
): string => {
  if (!inputValue || isNaN(parseFloat(inputValue))) return '0';
  const val = parseFloat(inputValue);

  let result = 0;
  const from = activeSide === 'from' ? fromUnit : toUnit;
  const to = activeSide === 'from' ? toUnit : fromUnit;

  if (category === 'length') {
    result = convertLength(val, from, to);
  } else if (category === 'weight') {
    result = convertWeight(val, from, to);
  } else if (category === 'temperature') {
    result = convertTemperature(val, from, to);
  }

  if (Math.abs(result) < 0.0001 && result !== 0) {
    return result.toExponential(4);
  }
  return Number(result.toFixed(4)).toString();
};
