import React, { memo } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/chlibTheme';

/**
 * Выравнивание кнопок действий в `Card.Actions`.
 */
export type CardActionsAlign = 'left' | 'right' | 'center' | 'between';

/**
 * Пропсы панели действий `Card.Actions`.
 */
export interface CardActionsProps {
  /** Кнопки или другие элементы действий. */
  children?: React.ReactNode;

  /** Горизонтальное выравнивание элементов. @default 'right' */
  align?: CardActionsAlign;

  /** Расстояние между кнопками. @default 8 */
  gap?: number;

  /** Показывать тонкий разделитель над панелью действий. @default false */
  divider?: boolean;

  /** Дополнительные стили контейнера. */
  style?: StyleProp<ViewStyle>;
}

const ALIGN_MAP: Record<CardActionsAlign, ViewStyle['justifyContent']> = {
  left: 'flex-start',
  right: 'flex-end',
  center: 'center',
  between: 'space-between',
};

/**
 * Панель действий внизу карточки (`Card.Actions`).
 */
function CardActions({
  children,
  align = 'right',
  gap = 8,
  divider = false,
  style,
}: CardActionsProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.actions,
        { justifyContent: ALIGN_MAP[align], gap },
        divider && {
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: theme.colors.card.border,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});

export default memo(CardActions);
