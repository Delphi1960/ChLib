// TabView.Item.tsx
import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

export interface TabViewItemProps {
  tabViewContainer?: ViewStyle;
  /** Содержимое вкладки */
  children: ReactNode;
}

export default function TabViewItem({
  tabViewContainer,
  children,
}: TabViewItemProps) {
  return (
    <View style={[styles.tabViewContainer, tabViewContainer]}>{children}</View>
  );
}

const styles = StyleSheet.create({
  tabViewContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: 'transparent',
  },
});
