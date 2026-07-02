import { StyleSheet } from 'react-native';
import { Spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.two,
  },
  backButton: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
  },
  backButtonText: {
    color: '#3c87f7',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.six,
  },
  cardContainer: {
    marginTop: Spacing.three,
    gap: Spacing.two,
    position: 'relative',
  },
  currencyCard: {
    borderRadius: Spacing.four,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  flagText: {
    fontSize: 22,
  },
  currencyCode: {
    fontSize: 16,
  },
  chevron: {
    fontSize: 10,
    opacity: 0.5,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    gap: Spacing.one,
    overflow: 'hidden',
  },
  symbolText: {
    fontSize: 24,
    opacity: 0.7,
  },
  valueText: {
    fontSize: 32,
    fontWeight: '600',
    textAlign: 'right',
  },
  currencyName: {
    fontSize: 12,
  },
  swapButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: -Spacing.two,
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  swapIcon: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  rateInfoContainer: {
    alignItems: 'center',
    marginVertical: Spacing.two,
    gap: Spacing.one,
  },
  rateInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  refreshButton: {
    padding: Spacing.one,
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshIcon: {
    fontSize: 14,
  },
  liveStatusText: {
    fontSize: 10,
    opacity: 0.6,
  },
  modalOverlay: {
    position: 'absolute',
    top: Spacing.three,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: Spacing.four,
    padding: Spacing.three,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: Spacing.two,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  closeButton: {
    padding: Spacing.one,
  },
  modalScroll: {
    marginTop: Spacing.two,
    flex: 1,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
    marginVertical: 2,
  },
  modalFlag: {
    fontSize: 28,
    marginRight: Spacing.two,
  },
  modalDetails: {
    flex: 1,
  },
  modalSymbol: {
    fontSize: 18,
    opacity: 0.7,
  },
});
