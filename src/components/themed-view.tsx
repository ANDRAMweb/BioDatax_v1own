import React from 'react';
import { View, useColorScheme } from 'react-native';

export function ThemedView({ style, type, ...props }: any) {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? { background: '#1a1a1a', backgroundElement: '#2a2a2a' } : { background: '#fff', backgroundElement: '#f0f0f0' };
  
  return (
    <View
      style={[
        { backgroundColor: colors.background },
        type === 'backgroundElement' && { backgroundColor: colors.backgroundElement },
        style,
      ]}
      {...props}
    />
  );
}