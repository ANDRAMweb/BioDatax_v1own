import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export function Collapsible({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <View>
      <TouchableOpacity onPress={() => setOpen(!open)}>
        <Text>{open ? '▼' : '▶'} {title}</Text>
      </TouchableOpacity>
      {open && <View>{children}</View>}
    </View>
  );
}