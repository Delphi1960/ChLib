import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewProps, StyleProp, ViewStyle } from 'react-native';

/**
 * Пропсы компонента List.
 */
export interface ListProps extends ViewProps {
  /**
   * Дочерние элементы списка (List.Item, List.Accordion, Divider и т.д.).
   */
  children?: ReactNode;

  /**
   * Стили контейнера списка.
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Базовый компонент-контейнер списка.
 * Объединяет элементы списка в единый визуальный блок.
 */
export default function List({ children, style, ...props }: ListProps) {
  return (
    <View style={[styles.container, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
});


const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
});