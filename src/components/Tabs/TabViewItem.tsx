// TabViewItem.tsx
import React, { ReactNode } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';

export interface TabViewItemProps {
  /** Стили контейнера вкладки */
  tabViewContainer?: StyleProp<ViewStyle>;
  /** Включает вертикальную прокрутку содержимого вкладки */
  scrollable?: boolean;
  /** Стили contentContainerStyle для ScrollView (когда scrollable={true}) */
  contentContainerStyle?: StyleProp<ViewStyle>;
  /** Показывать ли вертикальный индикатор прокрутки */
  showsVerticalScrollIndicator?: boolean;
  /** Содержимое вкладки */
  children: ReactNode;
}

export default function TabViewItem({
  tabViewContainer,
  scrollable = false,
  contentContainerStyle,
  showsVerticalScrollIndicator = true,
  children,
}: TabViewItemProps) {
  if (scrollable) {
    return (
      <ScrollView
        style={[styles.tabViewContainer, tabViewContainer]}
        contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
        nestedScrollEnabled
        showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      >
        {children}
      </ScrollView>
    );
  }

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
  scrollContent: {
    flexGrow: 1,
  },
});
