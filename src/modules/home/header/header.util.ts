export interface TickerItem {
  id: string;
  name: string;
  icon: string;
  price: number;
  prefix: string;
  suffix: string;
  isCurrency: boolean;
  change: number;
}

export const INITIAL_ITEMS: TickerItem[] = [
  { id: 'gold', name: 'Gold (10g)', icon: '🟡', price: 72450.00, prefix: '₹', suffix: '', isCurrency: true, change: 0.12 },
  { id: 'silver', name: 'Silver (1kg)', icon: '🥈', price: 88100.00, prefix: '₹', suffix: '', isCurrency: true, change: -0.08 },
  { id: 'sensex', name: 'SENSEX', icon: '📈', price: 77301.14, prefix: '', suffix: '', isCurrency: false, change: 0.35 },
  { id: 'nifty', name: 'NIFTY 50', icon: '📊', price: 23516.00, prefix: '', suffix: '', isCurrency: false, change: 0.42 },
  { id: 'btc', name: 'BTC', icon: '🪙', price: 61245.00, prefix: '$', suffix: '', isCurrency: true, change: -1.15 },
];

export const MOCK_NOTIFICATIONS = [
  { id: '1', title: 'Market Alert', desc: 'Bitcoin crossed $58,500.', time: '2m ago' },
  { id: '2', title: 'Live Exchange Rates', desc: 'Real-time rates successfully updated.', time: '10m ago' },
  { id: '3', title: 'Update Available', desc: 'OneToolX v1.2.0 is ready to download.', time: '2h ago' },
];

export const ITEM_WIDTH = 200;
export const LOOP_DURATION = 18000;
export const PRICE_REFRESH_INTERVAL = 4000;
