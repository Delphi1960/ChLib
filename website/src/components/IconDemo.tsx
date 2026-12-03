import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function BasicIconExample() {
  return (
    <LivePreview>
      <View style={styles.row}>
        <Icon name="home" size={28} />
        <Icon name="heart" size={28} color="#e11d48" />
        <Icon name="star" size={28} color="#f59e0b" />
        <Icon name="rocket-launch" size={28} color="#6366f1" />
        <Icon name="check-decagram" size={28} color="#10b981" />
        <Icon name="cog" size={28} color="#64748b" />
      </View>
    </LivePreview>
  );
}

export function SizesIconExample() {
  return (
    <LivePreview>
      <View style={styles.row}>
        <Icon name="fruit-cherries" size={18} color="#d6336c" />
        <Icon name="fruit-cherries" size={26} color="#d6336c" />
        <Icon name="fruit-cherries" size={36} color="#d6336c" />
        <Icon name="fruit-cherries" size={48} color="#d6336c" />
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    flexWrap: 'wrap',
  },
});
