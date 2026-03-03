import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

type ExchangeHeaderProps = {
  title?: string;
  showBack?: boolean;
  showNotifications?: boolean;
  notificationCount?: number;
};

export function ExchangeHeader({
  title = 'Exchange',
  showBack = true,
  showNotifications = true,
  notificationCount = 1,
}: ExchangeHeaderProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.side}>
        {showBack ? (
          <Pressable
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/');
              }
            }}
            style={({ pressed, hovered }) => [
              styles.iconButton,
              (pressed || hovered) && styles.iconButtonHover,
            ]}
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </Pressable>
        ) : <View style={styles.placeholder} />}
      </View>

      <ThemedText type="defaultSemiBold" style={styles.title}>
        {title}
      </ThemedText>

      <View style={styles.side}>
        {showNotifications ? (
          <Pressable
            style={({ pressed, hovered }) => [
              styles.iconButton,
              (pressed || hovered) && styles.iconButtonHover,
            ]}
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
            {notificationCount > 0 && (
              <View style={styles.badge}>
                <View style={styles.badgeDot} />
              </View>
            )}
          </Pressable>
        ) : <View style={styles.placeholder} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    paddingVertical: 12,
    marginBottom: 8,
  },
  side: {
    minWidth: 40,
    alignItems: 'center',
  },
  placeholder: {
    width: 40,
    height: 40,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  iconButtonHover: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 18,
    color: '#FFFFFF',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e84c6b',
  },
});
