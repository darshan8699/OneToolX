import { useState, useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { getQrCodeUrl } from './qr.util';

export function useQr() {
  const [activeTab, setActiveTab] = useState<'generate' | 'scan'>('generate');
  const [text, setText] = useState('https://onetoolx.com');
  const [qrUrl, setQrUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const scanAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (activeTab === 'scan') {
      setIsScanning(true);
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanAnim, {
            toValue: 247,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(scanAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      setIsScanning(false);
      scanAnim.setValue(0);
    }
  }, [activeTab, scanAnim]);

  const handleGenerate = () => {
    setQrUrl(getQrCodeUrl(text));
  };

  useEffect(() => {
    handleGenerate();
  }, []);

  return {
    activeTab,
    setActiveTab,
    text,
    setText,
    qrUrl,
    scanAnim,
    handleGenerate,
    isScanning,
  };
}
