import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.root}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          React Native UI Challenge
        </ThemedText>
        <Link href="/exchange" asChild>
          <Pressable
            style={({ pressed, hovered }) => [
              styles.button,
              pressed && styles.buttonPressed,
              hovered && styles.buttonHover,
            ]}
          >
            <ThemedText type="defaultSemiBold" style={styles.buttonText}>
              Open Exchange UI
            </ThemedText>
          </Pressable>
        </Link>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F0F0F',
  },
  content: {
    alignItems: 'center',
    gap: 24,
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#2C2C3F',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonHover: {
    backgroundColor: '#3C3C4F',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});
