import { useState, useEffect } from 'react';

export function useMarket() {
  const [sensex, setSensex] = useState({ price: 77301.14, change: 0.35 });
  const [nifty, setNifty] = useState({ price: 23516.00, change: 0.42 });
  const [btc, setBtc] = useState({ price: 61245.00, change: -1.15 });

  useEffect(() => {
    const interval = setInterval(() => {
      setSensex((prev) => {
        const rand = (Math.random() * 0.12 - 0.06) / 100;
        return {
          price: prev.price * (1 + rand),
          change: Number((prev.change + rand * 100).toFixed(2)),
        };
      });
      setNifty((prev) => {
        const rand = (Math.random() * 0.12 - 0.06) / 100;
        return {
          price: prev.price * (1 + rand),
          change: Number((prev.change + rand * 100).toFixed(2)),
        };
      });
      setBtc((prev) => {
        const rand = (Math.random() * 0.2 - 0.1) / 100;
        return {
          price: prev.price * (1 + rand),
          change: Number((prev.change + rand * 100).toFixed(2)),
        };
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return { sensex, nifty, btc };
}
