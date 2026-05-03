import React from 'react';
import { View, Text } from 'react-native';
import { useColorScheme } from 'react-native';

export function AnimatedSplashOverlay() {
  return null;
}

export function AnimatedIcon() {
  const scheme = useColorScheme();
  return (
    <View style={{ width: 100, height: 100, backgroundColor: scheme === 'dark' ? '#2a2a2a' : '#f0f0f0', borderRadius: 50 }} />
  );
}