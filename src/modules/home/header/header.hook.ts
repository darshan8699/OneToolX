import { useRouter } from 'expo-router';
import { useState, useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { INITIAL_ITEMS, ITEM_WIDTH, LOOP_DURATION, PRICE_REFRESH_INTERVAL, TickerItem } from './header.util';

export function useHeaderTicker() {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [items, setItems] = useState<TickerItem[]>(INITIAL_ITEMS);
  const [hasUnread, setHasUnread] = useState(true);
  const router = useRouter();

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: -1,
        duration: LOOP_DURATION,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [animatedValue]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prevItems) =>
        prevItems.map((item) => {
          const percent = (Math.random() * 0.2 - 0.1) / 100;
          const newPrice = item.price * (1 + percent);
          const changePercent = percent * 100;
          return {
            ...item,
            price: newPrice,
            change: Number((item.change + changePercent).toFixed(2)),
          };
        })
      );
    }, PRICE_REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  const translateX = animatedValue.interpolate({
    inputRange: [-1, 0],
    outputRange: [-(INITIAL_ITEMS.length * ITEM_WIDTH), 0],
  });

  const handleNotificationPress = () => {
    setHasUnread(false);
    router.push('/notifications');
  };

  return {
    items,
    hasUnread,
    translateX,
    handleNotificationPress,
  };
}
