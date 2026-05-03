import * as React from 'react';
import { Link } from 'expo-router';
import { Text, StyleSheet } from 'react-native';

export function ExternalLink(props: React.ComponentProps<typeof Link>) {
  return (
    <Link target="_blank" {...props}>
      <Text style={[styles.text, props.style]}>{props.children}</Text>
    </Link>
  );
}

const styles = StyleSheet.create({
  text: {
    textDecorationLine: 'underline',
  },
});