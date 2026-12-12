import React, { memo } from 'react';
import {
  GestureResponderEvent,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme/chlibTheme';
import CardHeader from './CardHeader';

/**
 * Вариант оформления карточки `Card`.
 * - `'elevated'` — карточка с мягкой тенью (по умолчанию)
 * - `'outlined'` — плоская карточка с рамкой
 * - `'filled'` — карточка с контрастной заливкой без тени
 */
export type CardVariant = 'elevated' | 'outlined' | 'filled';

/**
 * Пропсы компонента `Card`.
 */
export interface CardProps {
  /** Вариант оформления карточки (`'elevated'` | `'outlined'` | `'filled'`). @default 'elevated' */
  variant?: CardVariant;

  /** Радиус скругления углов в пикселях. @default 14 */
  radius?: number;

  /**
   * Внутренний отступ карточки. По умолчанию `0` (для работы с `Card.Cover`, `Card.Header`, `Card.Content`),
   * но для простых карточек удобно передать, например, `padding={16}`.
   */
  padding?: number;

  /** Быстрый заголовок карточки (автоматически рендерит `Card.Header`). */
  title?: string;

  /** Быстрый подзаголовок карточки (используется вместе с `title`). */
  subtitle?: string;

  /** Обработчик нажатия — превращает карточку в интерактивную (`Pressable`). */
  onPress?: (event: GestureResponderEvent) => void;

  /** Обработчик долгого нажатия. */
  onLongPress?: (event: GestureResponderEvent) => void;

  /** Отключает нажатие на интерактивную карточку. @default false */
  disabled?: boolean;

  /** Переопределяет цвет фона карточки. */
  backgroundColor?: string;

  /** Переопределяет цвет рамки карточки. */
  borderColor?: string;

  /** Сила тени на Android для `variant="elevated"`. @default 3 */
  elevation?: number;

  /** Дополнительные стили внешнего контейнера карточки. */
  style?: StyleProp<ViewStyle>;

  /** Содержимое карточки (`Card.Cover`, `Card.Header`, `Card.Content`, `Card.Actions` или произвольный JSX). */
  children?: React.ReactNode;

  /** Описание для скринридеров (TalkBack / VoiceOver). */
  accessibilityLabel?: string;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

/**
 * Универсальный компонент карточки (`Card`) с вариантами `elevated`, `outlined`, `filled`,
 * поддержкой нажатия (`onPress`) и подкомпонентами `Card.Header`, `Card.Cover`, `Card.Content`, `Card.Actions`.
 */
function Card({
  variant = 'elevated',
  radius = 14,
  padding,
  title,
  subtitle,
  onPress,
  onLongPress,
  disabled = false,
  backgroundColor,
  borderColor,
  elevation = 3,
  style,
  children,
  accessibilityLabel,
  testID,
}: CardProps) {
  const { theme } = useTheme();
  const isDark = theme.mode === 'dark';

  const resolvedBg =
    backgroundColor ??
    (variant === 'filled'
      ? theme.colors.card.filledBackground
      : variant === 'outlined'
        ? theme.colors.card.outlinedBackground
        : theme.colors.card.background);

  const resolvedBorder = borderColor ?? theme.colors.card.border;

  const variantStyle: ViewStyle =
    variant === 'elevated'
      ? {
          backgroundColor: resolvedBg,
          borderColor: isDark ? resolvedBorder : 'transparent',
          borderWidth: isDark ? StyleSheet.hairlineWidth : 0,
          elevation,
          boxShadow: isDark
            ? '0px 4px 12px rgba(0, 0, 0, 0.4)'
            : '0px 3px 10px rgba(15, 23, 42, 0.1)',
        }
      : variant === 'outlined'
        ? {
            backgroundColor: resolvedBg,
            borderColor: resolvedBorder,
            borderWidth: 1,
          }
        : {
            backgroundColor: resolvedBg,
          };

  const innerContent = (
    <View
      style={[
        styles.inner,
        { borderRadius: radius },
        padding !== undefined && { padding },
      ]}
    >
      {title ? <CardHeader title={title} subtitle={subtitle} /> : null}
      {children}
    </View>
  );

  const isInteractive = Boolean(onPress || onLongPress);

  if (isInteractive) {
    return (
      <Pressable
        testID={testID}
        disabled={disabled}
        onPress={onPress}
        onLongPress={onLongPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? title}
        accessibilityState={{ disabled }}
        style={({ pressed }) => [
          styles.outer,
          { borderRadius: radius },
          variantStyle,
          disabled && styles.disabled,
          pressed && !disabled && styles.pressed,
          style,
        ]}
      >
        {innerContent}
      </Pressable>
    );
  }

  return (
    <View
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      style={[styles.outer, { borderRadius: radius }, variantStyle, style]}
    >
      {innerContent}
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: '100%',
  },
  inner: {
    overflow: 'hidden',
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
});

export default memo(Card);
