import React, { memo } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

/**
 * Пропсы области содержимого `Card.Content`.
 */
export interface CardContentProps {
  /** Содержимое карточки. */
  children?: React.ReactNode;

  /** Вертикальный отступ между элементами внутри контента. @default 8 */
  gap?: number;

  /** Дополнительные стили контейнера. */
  style?: StyleProp<ViewStyle>;
}

/**
 * Основная область содержимого карточки (`Card.Content`).
 */
function CardContent({ children, gap = 8, style }: CardContentProps) {
  return <View style={[styles.content, { gap }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});

export default memo(CardContent);
