import React, { memo, ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewProps,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../../theme/chlibTheme';

/**
 * Пропсы компонента-контейнера List.
 */
export interface ListProps extends ViewProps {
  /**
   * Опциональный заголовок секции списка (отображается над элементами).
   */
  title?: string;

  /**
   * Стили заголовка секции списка.
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Добавляет тонкую рамку `theme.colors.divider` вокруг контейнера списка.
   * @default false
   */
  bordered?: boolean;

  /**
   * Дочерние элементы списка (`List.Item`, `List.Accordion`, `Divider` и т.д.).
   */
  children?: ReactNode;

  /**
   * Стили контейнера списка.
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Базовый компонент-контейнер списка.
 * Объединяет элементы (`List.Item`, `List.Accordion`) в единый визуальный блок
 * с автоматической поддержкой светлой и тёмной темы.
 */
function List({
  title,
  titleStyle,
  bordered = false,
  children,
  style,
  ...props
}: ListProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.surface },
        bordered && {
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.divider,
        },
        style,
      ]}
      {...props}
    >
      {title ? (
        <Text
          style={[
            styles.title,
            { color: theme.colors.secondaryText },
            titleStyle,
          ]}
        >
          {title}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default memo(List);
