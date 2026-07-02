import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Commodities } from '../tools/commodities/commodities';
import { CurrencyModule } from '../tools/currency/currency-module';
import { FileModule } from '../tools/file/file';
import { ImageModule } from '../tools/image/image';
import { Market } from '../tools/market/market';
import { MusicModule } from '../tools/music/music';
import { PdfModule } from '../tools/pdf/pdf';
import { QrModule } from '../tools/qr/qr';
import { ScaleModule } from '../tools/scale/scale';

import { ThemedView } from '@/common/themed-view';
import { ThemedText } from '@/common/themed-text';
import { useTheme } from '@/hooks/use-theme';
import { Header } from './header/header';
import { styles } from './home.style';
import { ActiveView } from './home.type';
import { ToolCard } from './tool-card/tool-card';

// ─── Tool data ────────────────────────────────────────────────────────────────
const TOOLS: Array<{
  id: ActiveView;
  title: string;
  description: string;
  emoji: string;
  accentColor: string;
  disabled?: boolean;
}> = [
  {
    id: 'commodities',
    title: 'Commodities',
    description: 'Gold & Silver rates',
    emoji: '🟡',
    accentColor: 'rgba(255,215,0,0.22)',
  },
  {
    id: 'market',
    title: 'Market',
    description: 'Live Nifty & Sensex',
    emoji: '📈',
    accentColor: 'rgba(52,199,89,0.22)',
  },
  {
    id: 'currencies',
    title: 'Currencies',
    description: 'Real-time converter',
    emoji: '💵',
    accentColor: 'rgba(60,135,247,0.22)',
  },
  {
    id: 'scale',
    title: 'Scale & Units',
    description: 'A–Z conversions',
    emoji: '⚖️',
    accentColor: 'rgba(94,92,230,0.22)',
  },
  {
    id: 'image',
    title: 'Image Tool',
    description: 'Edit, crop & convert',
    emoji: '🖼️',
    accentColor: 'rgba(255,149,0,0.22)',
  },
  {
    id: 'music',
    title: 'Music Tool',
    description: 'Join, trim & convert',
    emoji: '🎵',
    accentColor: 'rgba(255,45,85,0.22)',
  },
  {
    id: 'file',
    title: 'File Tool',
    description: 'Excel, Word to PDF',
    emoji: '📁',
    accentColor: 'rgba(175,82,222,0.22)',
  },
  {
    id: 'pdf',
    title: 'PDF Tool',
    description: 'Merge, split & edit',
    emoji: '📄',
    accentColor: 'rgba(255,107,107,0.22)',
  },
  {
    id: 'qr',
    title: 'QR Scanner',
    description: 'Scan & generate QR',
    emoji: '🔍',
    accentColor: 'rgba(0,199,190,0.22)',
  },
  {
    id: 'notes',
    title: 'Notes',
    description: 'Sticky notes & reminders',
    emoji: '📝',
    accentColor: 'rgba(255,214,10,0.22)',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const theme = useTheme();

  const renderContent = () => {
    switch (activeView) {
      case 'currencies':
        return <CurrencyModule onBack={() => setActiveView('dashboard')} />;
      case 'scale':
        return <ScaleModule onBack={() => setActiveView('dashboard')} />;
      case 'qr':
        return <QrModule onBack={() => setActiveView('dashboard')} />;
      case 'commodities':
        return <Commodities onBack={() => setActiveView('dashboard')} />;
      case 'market':
        return <Market onBack={() => setActiveView('dashboard')} />;
      case 'image':
        return <ImageModule onBack={() => setActiveView('dashboard')} />;
      case 'music':
        return <MusicModule onBack={() => setActiveView('dashboard')} />;
      case 'file':
        return <FileModule onBack={() => setActiveView('dashboard')} />;
      case 'pdf':
        return <PdfModule onBack={() => setActiveView('dashboard')} />;
      case 'notes':
        // Notes screen placeholder — will be built in a follow-up
        return null;
      default:
        return (
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header: top bar + greeting + ticker */}
            <Header />

            {/* Section heading */}
            <View style={styles.sectionRow}>
              <ThemedText style={[styles.sectionTitle, { color: theme.text }]}>
                Your Tools
              </ThemedText>
              <ThemedText style={[styles.sectionCount, { color: theme.textSecondary }]}>
                {TOOLS.length} tools
              </ThemedText>
            </View>

            {/* 3-column tool grid */}
            <View style={styles.gridContainer}>
              {TOOLS.map((tool, index) => (
                <ToolCard
                  key={tool.id}
                  title={tool.title}
                  description={tool.description}
                  emoji={tool.emoji}
                  accentColor={tool.accentColor}
                  onPress={() => setActiveView(tool.id)}
                  disabled={tool.disabled}
                  index={index}
                />
              ))}

              {/* Coming Soon placeholder (fills last cell) */}
              <ToolCard
                title="Coming Soon"
                description="More tools on the way"
                emoji="➕"
                accentColor="rgba(142,142,147,0.15)"
                disabled
                index={TOOLS.length}
              />
            </View>
          </ScrollView>
        );
    }
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {renderContent()}
      </SafeAreaView>
    </ThemedView>
  );
}
