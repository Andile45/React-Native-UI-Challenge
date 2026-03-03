import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

type IconProps = {
  size?: number;
  style?: ViewStyle;
};

export function EthIcon({ size = 36, style }: IconProps) {
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }, style]}>
      <Text style={[styles.ethGlyph, { fontSize: Math.round(size * 0.6) }]}>Ξ</Text>
    </View>
  );
}

export function UsdIcon({ size = 36, style }: IconProps) {
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: '#2b2b2b' }, style]}>
      <Text style={[styles.usdGlyph, { fontSize: Math.round(size * 0.6) }]}>$</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ethGlyph: {
    color: '#fff',
    fontWeight: '700',
    lineHeight: 20,
  },
  usdGlyph: {
    color: '#fff',
    fontWeight: '700',
    lineHeight: 20,
  },
});
