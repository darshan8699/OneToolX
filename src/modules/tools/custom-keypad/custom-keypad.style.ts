import { StyleSheet } from 'react-native';
import { Spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
    padding: Spacing.two,
    width: '100%',
    alignSelf: 'center',
    maxWidth: 400,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.two,
    justifyContent: 'space-between',
  },
  keyButton: {
    flex: 1,
    height: 70,
    borderRadius: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  keyText: {
    fontSize: 28,
    fontWeight: '600',
    textAlign: 'center',
  },
});
