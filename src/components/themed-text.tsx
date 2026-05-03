import React from 'react';
import { Text, useColorScheme } from 'react-native';

export function ThemedText({ type = 'default', style, ...props }: any) {
  const scheme = useColorScheme();
  const colors = {
    light: { text: '#000', secondaryText: '#666' },
    dark: { text: '#fff', secondaryText: '#aaa' },
  };
  const colorScheme = colors[scheme || 'light'];

  return (
    <Text
      style={[
        { color: colorScheme.text },
        type === 'secondary' && { color: colorScheme.secondaryText },
        style,
      ]}
      {...props}
    />
  );
}