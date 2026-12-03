import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function ThemeGradientExample() {
  return (
    <LivePreview>
      <View style={styles.row}>
        <LinearGradient variant="primary" style={styles.card}>
          <Text style={styles.label}>variant="primary"</Text>
        </LinearGradient>
        <LinearGradient variant="secondary" style={styles.card}>
          <Text style={styles.label}>variant="secondary"</Text>
        </LinearGradient>
      </View>
    </LivePreview>
  );
}

export function CustomGradientExample() {
  return (
    <LivePreview>
      <View style={styles.col}>
        <LinearGradient
          colors={['#ec4899', '#8b5cf6', '#3b82f6']}
          angle={90}
          style={styles.banner}
        >
          <Text style={styles.label}>angle={90} (слева направо)</Text>
        </LinearGradient>
        <LinearGradient
          colors={['#f59e0b', '#ef4444']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <Text style={styles.label}>start=(0,0) → end=(1,1)</Text>
        </LinearGradient>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  col: {
    gap: 12,
    width: '100%',
  },
  card: {
    flex: 1,
    height: 84,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  banner: {
    width: '100%',
    height: 64,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  label: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});
