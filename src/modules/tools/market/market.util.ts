export const getSparklineData = (isPositive: boolean): number[] => {
  return [30, 45, 35, 55, 40, 60, 48, 65, 50, isPositive ? 75 : 20];
};
