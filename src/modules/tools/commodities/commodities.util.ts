export const calculateValue = (input: string, price: number, unitSize: number): string => {
  const val = parseFloat(input);
  if (isNaN(val)) return '0';
  return ((val / unitSize) * price).toLocaleString(undefined, {
    maximumFractionDigits: 2,
  });
};
