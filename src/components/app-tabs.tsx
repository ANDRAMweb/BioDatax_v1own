import React from 'react';
import { useColorScheme } from 'react-native';
import { Colors } from '@/constants/theme';

export function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme || 'light'];
  return null;
}