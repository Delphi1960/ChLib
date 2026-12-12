import React, { memo } from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import Icon from '../Icon';
import { useTheme } from '../../theme/chlibTheme';

/**
 * Пропсы шапки карточки `Card.Header`.
 */
export interface CardHeaderProps {
  /** Заголовок карточки (строка или кастомный элемент). */
  title: string | React.ReactNode;

  /** Подзаголовок под заголовком (строка или кастомный элемент). */
  subtitle?: string | React.ReactNode;

  /** Кастомный элемент слева (например, аватар или бейдж). Имеет приоритет над `iconName`. */
  left?: React.ReactNode;

  /** Кастомный элемент справа (например, кнопка меню, иконка или бейдж). */
  right?: React.ReactNode;

  /** Имя векторной иконки слева (если не передан `left`). */
  iconName?: string;

  /** Семейство векторных иконок. */
  iconFamily?: string;

  /** Размер иконки слева. @default 24 */
  iconSize?: number;

  /** Цвет иконки слева (по умолчанию `theme.colors.primary`). */
  iconColor?: string;

  /** Показывать тонкий разделитель под шапкой. @default false */
  divider?: boolean;

  /** Дополнительные стили контейнера шапки. */
  style?: StyleProp<ViewStyle>;

  /** Дополнительные стили заголовка. */
  titleStyle?: StyleProp<TextStyle>;

  /** Дополнительные стили подзаголовка. */
  subtitleStyle?: StyleProp<TextStyle>;
}

/**
 * Шапка карточки (`Card.Header`) с заголовком, подзаголовком и слотами `left`/`right`.
 */
function CardHeader({
  title,
  subtitle,
  left,
  right,
  iconName,
  iconFamily,
  iconSize = 24,
  iconColor,
  divider = false,
  style,
  titleStyle,
  subtitleStyle,
}: CardHeaderProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.header,
        divider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: theme.colors.card.border,
        },
        style,
      ]}
    >
      {left !== undefined ? (
        <View style={styles.leftSlot}>{left}</View>
      ) : iconName ? (
        <View style={styles.leftSlot}>
          <Icon
            name={iconName}
            family={iconFamily}
            size={iconSize}
            color={iconColor ?? theme.colors.primary}
          />
        </View>
      ) : null}

      <View style={styles.textColumn}>
        {typeof title === 'string' ? (
          <Text
            numberOfLines={2}
            style={[
              styles.title,
              { color: theme.colors.card.title },
              titleStyle,
            ]}
          >
            {title}
          </Text>
        ) : (
          title
        )}

        {subtitle !== undefined &&
          subtitle !== null &&
          (typeof subtitle === 'string' ? (
            <Text
              numberOfLines={2}
              style={[
                styles.subtitle,
                { color: theme.colors.card.subtitle },
                subtitleStyle,
              ]}
            >
              {subtitle}
            </Text>
          ) : (
            subtitle
          ))}
      </View>

      {right !== undefined && <View style={styles.rightSlot}>{right}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  leftSlot: {
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 22,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
    lineHeight: 18,
  },
  rightSlot: {
    marginLeft: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(CardHeader);
