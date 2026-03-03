import ExchangeCard from '@/components/exchange-card';
import { ExchangeHeader } from '@/components/exchange-header';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function ExchangeScreen() {
  return (
    <View style={styles.root}>
      <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="bgLeft" x1="0" y1="0.5" x2="1" y2="0.5">
            <Stop offset="0" stopColor="#1a0a2e" stopOpacity="0.5" />
            <Stop offset="0.4" stopColor="#0F0F0F" stopOpacity="0" />
          </LinearGradient>
          <LinearGradient id="bgRight" x1="1" y1="0.5" x2="0" y2="0.5">
            <Stop offset="0" stopColor="#1a0a2e" stopOpacity="0.5" />
            <Stop offset="0.4" stopColor="#0F0F0F" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Rect width={SCREEN_WIDTH} height={SCREEN_HEIGHT} fill="#0F0F0F" />
        <Rect width={SCREEN_WIDTH * 0.35} height={SCREEN_HEIGHT} fill="url(#bgLeft)" />
        <Rect x={SCREEN_WIDTH * 0.65} width={SCREEN_WIDTH * 0.35} height={SCREEN_HEIGHT} fill="url(#bgRight)" />
      </Svg>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ExchangeHeader title="Exchange" showBack showNotifications notificationCount={0} />
        <ExchangeCard />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0F0F0F',
    alignItems: 'center',
  },
  safe: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 12,
    paddingTop: 8,
  },
});

