import React, { useState } from 'react';
import { Dimensions, Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { EthSvg, UsdSvg } from './icons-svg';
import { ThemedText } from './themed-text';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type CurrencyRowProps = {
  icon?: React.ReactNode;
  label: string;
  value: string;
  subValue?: string;
  showDropdown?: boolean;
};

function CurrencyRow({ icon, label, value, subValue, showDropdown = true }: CurrencyRowProps) {
  return (
    <View style={styles.currencyBlock}>
      <View style={styles.rowTop}>
        <View style={styles.leftRow}>
          {icon ? (
            <View style={styles.iconCircle}>
              {icon}
            </View>
          ) : (
            <View style={styles.iconPlaceholder} />
          )}
          <ThemedText type="defaultSemiBold" style={styles.currencyLabel}>
            {label}
          </ThemedText>
          {showDropdown && (
            <ThemedText style={styles.dropdownChevron}> ▼</ThemedText>
          )}
        </View>

        <ThemedText type={"title"} style={styles.value}>
          {value}
        </ThemedText>
      </View>

      <View style={styles.rowBottom}>
        <ThemedText style={styles.balanceLabel}>Balance</ThemedText>
        <ThemedText style={styles.balanceValue}>{subValue ?? ''}</ThemedText>
      </View>
    </View>
  );
}

export default function ExchangeCard() {
  const [buyModalVisible, setBuyModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <CurrencyRow label="ETH" value="12,695" subValue="293.0187" icon={<EthSvg width={40} height={40} />} />

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <View style={styles.swapButtonContainer}>
            <Pressable
              style={({ pressed, hovered }) => [
                styles.swapButton,
                (pressed || hovered) && styles.swapButtonHover,
              ]}
            >
              <ThemedText style={styles.swapLabel}>⇅</ThemedText>
            </Pressable>
          </View>
        </View>

        <CurrencyRow label="USD" value="43,937.4" subValue="12,987.21" icon={<UsdSvg width={26} height={26}/>} />
      </View>

      <ThemedText style={styles.rateText}>1 ETH = 3,461.02 USD</ThemedText>

      <Pressable
        onPress={() => setBuyModalVisible(true)}
        style={({ pressed, hovered }) => [
          styles.buyButtonWrapper,
          pressed ? { opacity: 0.9 } : null,
          hovered ? { transform: [{ translateY: -2 }] } : null,
        ]}
      >
        <View style={styles.buyButtonGradient}>
          <Svg width={CARD_WIDTH} height={52} style={styles.buyButtonSvg}>
            <Defs>
              <LinearGradient id="buyBtnGrad" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor="#FFFFFF" />
                <Stop offset="1" stopColor="#E0E0E0" />
              </LinearGradient>
            </Defs>
            <Rect width={CARD_WIDTH} height={52} rx={28} fill="url(#buyBtnGrad)" />
          </Svg>
        </View>
        <View style={styles.buyButtonInner}>
          <ThemedText type="defaultSemiBold" style={styles.buyText}>Buy ETH</ThemedText>
        </View>
      </Pressable>

      <View style={styles.infoList}>
        <View style={styles.infoRow}>
          <ThemedText style={styles.infoLabel}>Estimate fee</ThemedText>
          <ThemedText style={styles.infoValue}>4.28 usd</ThemedText>
        </View>
        <View style={styles.infoRow}>
          <ThemedText style={styles.infoLabel}>You will receive</ThemedText>
          <ThemedText style={styles.infoValue}>43,941.68 USD</ThemedText>
        </View>
        <View style={styles.infoRow}>
          <ThemedText style={styles.infoLabel}>Spread</ThemedText>
          <ThemedText style={styles.infoValue}>0.2%</ThemedText>
        </View>
        <View style={styles.infoRow}>
          <ThemedText style={styles.infoLabel}>Gas fee</ThemedText>
          <ThemedText style={styles.infoValue}>0.0045 ETH</ThemedText>
        </View>
      </View>

      <Modal
        visible={buyModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setBuyModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setBuyModalVisible(false)}>
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <ThemedText type="title" style={styles.modalTitle}>Confirm purchase</ThemedText>
            <ThemedText style={styles.modalMessage}>
              You are about to buy 12.695 ETH for 43,937.4 USD. Estimate fee: 4.28 usd.
            </ThemedText>
            <View style={styles.modalActions}>
              <Pressable
                style={({ pressed }) => [styles.modalButton, styles.modalButtonCancel, pressed && styles.modalButtonPressed]}
                onPress={() => setBuyModalVisible(false)}
              >
                <ThemedText type="defaultSemiBold" style={styles.modalButtonCancelText}>Cancel</ThemedText>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.modalButton, styles.modalButtonConfirm, pressed && styles.modalButtonPressed]}
                onPress={() => setBuyModalVisible(false)}
              >
                <ThemedText type="defaultSemiBold" style={styles.modalButtonConfirmText}>Confirm</ThemedText>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const CARD_WIDTH = Math.min(360, SCREEN_WIDTH - 48);

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#2C2C3F',
    borderRadius: 18,
    paddingVertical: 22,
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 12,
    ...Platform.select({
      web: { boxShadow: '0 12px 20px rgba(0,0,0,0.7)' },
      default: {},
    }),
  },
  currencyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
  },
  currencyBlock: {
    paddingVertical: 8,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 0,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightRow: {
    alignItems: 'flex-end',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  icon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  iconPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginRight: 12,
  },
  currencyLabel: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  dropdownChevron: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 2,
  },
  value: {
    fontFamily: 'Poppins_500Medium',
    fontSize: SCREEN_WIDTH > 420 ? 72 : 48,
    color: '#FFFFFF',
    lineHeight: SCREEN_WIDTH > 420 ? 76 : 56,
    fontWeight: '500',
  },
  subValue: {
    fontSize: 12,
    color: '#a9a9a9',
    marginTop: 4,
  },
  balanceLabel: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: '#A0A0A0',
  },
  balanceValue: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: '#FFFFFF',
  },
  dividerContainer: {
    marginVertical: 10,
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
    width: '100%',
  },
  swapButtonContainer: {
    position: 'absolute',
    marginBottom:8,
    top: -18,
  },
  swapButton: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  swapButtonHover: {
    backgroundColor: 'rgba(30,30,30,0.9)',
    opacity: 0.95,
  },
  swapLabel: {
    color: '#FFFFFF',
    fontSize: 26,
  },
  rateText: {
    fontFamily: 'Poppins_400Regular',
    color: '#FFFFFF',
    marginBottom: 14,
    textAlign: 'center',
  },
  buyButtonWrapper: {
    width: CARD_WIDTH,
    height: 52,
    marginBottom: 18,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
    ...Platform.select({
      web: { boxShadow: '0 6px 10px rgba(0,0,0,0.25)' },
      default: {},
    }),
  },
  buyButtonGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  buyButtonSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  buyButtonInner: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyText: {
    fontFamily: 'Poppins_600SemiBold',
    color: '#000',
    fontSize: 16,
  },
  infoList: {
    width: CARD_WIDTH,
    paddingHorizontal: 6,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  infoLabel: {
    fontFamily: 'Poppins_400Regular',
    color: '#A0A0A0',
  },
  infoValue: {
    fontFamily: 'Poppins_400Regular',
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#2C2C3F',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  modalTitle: {
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  modalMessage: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    lineHeight: 22,
    color: '#A0A0A0',
    marginBottom: 24,
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalButtonPressed: {
    opacity: 0.9,
  },
  modalButtonCancel: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  modalButtonConfirm: {
    backgroundColor: '#FFFFFF',
  },
  modalButtonCancelText: {
    color: '#FFFFFF',
  },
  modalButtonConfirmText: {
    color: '#000000',
  },
});
