import React, { memo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../theme/chlibTheme';

/**
 * Пропсы компонента Badge.
 */
export interface BadgeProps {
  /**
   * Видимость бейджа. При `false` компонент не рендерится.
   * @default true
   */
  visible?: boolean;

  /**
   * Содержимое бейджа (число, строка или кастомный элемент, например Image/Icon).
   * Если не передано — отображается компактный бейдж-точка.
   */
  children?: React.ReactNode;

  /**
   * Базовый размер бейджа в пикселях (для бейджа-точки используется `size / 2`).
   * @default 20
   */
  size?: number;

  /**
   * Максимальное отображаемое число (если `children` — число больше `maxCount`,
   * отображается `${maxCount}+`, например `99+`).
   */
  maxCount?: number;

  /**
   * Цвет фона бейджа. По умолчанию берется `theme.colors.badge.background`.
   */
  backgroundColor?: string;

  /**
   * Цвет текста бейджа. По умолчанию берется `theme.colors.badge.text`.
   */
  textColor?: string;

  /**
   * Стили внешнего контейнера View.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили текста внутри бейджа.
   */
  textStyle?: StyleProp<TextStyle>;

  /**
   * Описание для скринридеров (TalkBack / VoiceOver).
   */
  accessibilityLabel?: string;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

const DEFAULT_SIZE = 20;

/**
 * Компонент бейджа (счётчик уведомлений, статус-метка или компактная точка).
 */
function Badge({
  children,
  size = DEFAULT_SIZE,
  visible = true,
  maxCount,
  style,
  textStyle,
  backgroundColor,
  textColor,
  accessibilityLabel,
  testID,
}: BadgeProps) {
  const { theme } = useTheme();

  if (!visible) {
    return null;
  }

  // Пустой children (undefined, null, '', boolean) рендерится как компактная точка
  const isDot =
    children === undefined ||
    children === null ||
    children === '' ||
    typeof children === 'boolean';

  const isTextContent =
    typeof children === 'string' || typeof children === 'number';

  const badgeSize = isDot ? size / 2 : size;
  const paddingHorizontal = isTextContent ? 4 : 0;

  // Форматирование числа с учётом maxCount (например, 150 -> "99+")
  const formattedContent =
    typeof children === 'number' &&
    maxCount !== undefined &&
    children > maxCount
      ? `${maxCount}+`
      : children;

  const defaultBackgroundColor = theme.colors.badge.background;
  const defaultTextColor = theme.colors.badge.text;

  return (
    <View
      testID={testID}
      accessible
      accessibilityLabel={
        accessibilityLabel ??
        (isTextContent ? String(formattedContent) : undefined)
      }
      style={[
        styles.container,
        {
          backgroundColor: backgroundColor || defaultBackgroundColor,
          height: badgeSize,
          minWidth: badgeSize,
          borderRadius: badgeSize / 2,
          paddingHorizontal,
        },
        style,
      ]}
    >
      {!isDot &&
        (isTextContent ? (
          <Text
            numberOfLines={1}
            style={[
              styles.text,
              {
                color: textColor || defaultTextColor,
                fontSize: badgeSize * 0.5,
                lineHeight: badgeSize,
              },
              textStyle,
            ]}
          >
            {formattedContent}
          </Text>
        ) : (
          children
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
});

export default memo(Badge);
