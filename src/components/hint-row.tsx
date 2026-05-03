import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function HintRow({ title, hint }: { title: string; hint: React.ReactNode }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.hint}>{hint}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  title: { fontWeight: '600' },
  hint: { flex: 1, alignItems: 'flex-end' },
});