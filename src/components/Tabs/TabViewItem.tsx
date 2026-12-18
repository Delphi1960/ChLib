import React, { memo, ReactNode, useContext } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { ScrollLockContext } from '../ScrollLockContext';

/**
 * Пропсы страницы контента внутри TabView (`Tabs.TabView.Item`).
 */
export interface TabViewItemProps {
  /**
   * Стили контейнера страницы вкладки (алиас: `style`).
   */
  tabViewContainer?: StyleProp<ViewStyle>;

  /**
   * Стили контейнера страницы вкладки (стандартный проп React Native).
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Включает вертикальную прокрутку содержимого вкладки через `ScrollView`.
   * @default false
   */
  scrollable?: boolean;

  /**
   * Стили `contentContainerStyle` для `ScrollView` (применяются при `scrollable={true}`).
   */
  contentContainerStyle?: StyleProp<ViewStyle>;

  /**
   * Показывать ли вертикальный индикатор прокрутки (при `scrollable={true}`).
   * @default true
   */
  showsVerticalScrollIndicator?: boolean;

  /**
   * Содержимое страницы вкладки.
   */
  children: ReactNode;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

/**
 * Компонент одной страницы контента внутри `Tabs.TabView`.
 * Поддерживает опциональную вертикальную прокрутку (`scrollable={true}`) с `nestedScrollEnabled`.
 */
function TabViewItem({
  tabViewContainer,
  style,
  scrollable = false,
  contentContainerStyle,
  showsVerticalScrollIndicator = true,
  children,
  testID,
}: TabViewItemProps) {
  const scrollLock = useContext(ScrollLockContext);

  if (scrollable) {
    return (
      <ScrollView
        testID={testID}
        style={[styles.tabViewContainer, tabViewContainer, style]}
        contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
        nestedScrollEnabled
        scrollEnabled={!scrollLock?.locked}
        showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <View
      testID={testID}
      style={[styles.tabViewContainer, tabViewContainer, style]}
    >
      {children}
    </View>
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

export default memo(TabViewItem);
