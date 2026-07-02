import { useState, useEffect } from 'react';
import { calculateValue } from './commodities.util';

export function useCommodities() {
  const [goldPrice, setGoldPrice] = useState(72450.00);
  const [silverPrice, setSilverPrice] = useState(88100.00);
  const [goldChange, setGoldChange] = useState(0.12);
  const [silverChange, setSilverChange] = useState(-0.08);

  const [goldInput, setGoldInput] = useState('10');
  const [silverInput, setSilverInput] = useState('1');

  useEffect(() => {
    const interval = setInterval(() => {
      setGoldPrice((prev) => {
        const rand = (Math.random() * 0.1 - 0.05) / 100;
        setGoldChange((c) => Number((c + rand * 100).toFixed(2)));
        return prev * (1 + rand);
      });
      setSilverPrice((prev) => {
        const rand = (Math.random() * 0.1 - 0.05) / 100;
        setSilverChange((c) => Number((c + rand * 100).toFixed(2)));
        return prev * (1 + rand);
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const goldCost = calculateValue(goldInput, goldPrice, 10);
  const silverCost = calculateValue(silverInput, silverPrice, 1);

  return {
    goldPrice,
    silverPrice,
    goldChange,
    silverChange,
    goldInput,
    setGoldInput,
    silverInput,
    setSilverInput,
    goldCost,
    silverCost,
  };
}
