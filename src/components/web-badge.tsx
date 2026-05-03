import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function WebBadge() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Web</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 4, backgroundColor: '#333', borderRadius: 4 },
  text: { color: '#fff', fontSize: 12 },
});