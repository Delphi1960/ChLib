import React, {
  cloneElement,
  isValidElement,
  memo,
  ReactElement,
  ReactNode,
  useMemo,
} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextStyle,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../theme/chlibTheme';

/**
 * Пропсы компонента TextStroke.
 */
export interface TextStrokeProps {
  /**
   * Содержимое: компонент `<Text>...</Text>` или обычная строка/число.
   */
  children: ReactNode;

  /**
   * Цвет обводки текста.
   * По умолчанию берется `theme.colors.textStroke.strokeColor`.
   */
  color?: string;

  /**
   * Толщина обводки в пикселях. При `<= 0` обводка не рисуется.
   * @default 1
   */
  stroke?: number;

  /**
   * Количество копий по окружности (качество обводки).
   * Если не указано, подбирается автоматически в зависимости от толщины `stroke`.
   */
  steps?: number;

  /**
   * Включает тень под текстом и обводкой.
   * Автоматически считается `true`, если передан `shadowColor`.
   * @default false
   */
  shadow?: boolean;

  /**
   * Цвет тени (например, `'rgba(0, 0, 0, 0.5)'`).
   * @default 'rgba(0, 0, 0, 0.5)'
   */
  shadowColor?: string;

  /**
   * Смещение тени по осям X и Y.
   * @default { width: 2, height: 2 }
   */
  shadowOffset?: { width: number; height: number };

  /**
   * Радиус размытия тени.
   * @default 3
   */
  shadowRadius?: number;

  /**
   * Стили внешнего контейнера View.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили текста (используются, если в `children` передана обычная строка или число).
   */
  textStyle?: StyleProp<TextStyle>;
}

type TextElementProps = {
  style?: StyleProp<TextStyle>;
  children?: ReactNode;
};

/**
 * Компонент для отрисовки текста с контурной обводкой и опциональной тенью.
 * Слои снизу вверх: тень -> обводка -> оригинальный текст.
 */
function TextStroke({
  children,
  color,
  stroke = 1,
  steps,
  shadow = false,
  shadowColor,
  shadowOffset = { width: 2, height: 2 },
  shadowRadius = 3,
  style,
  textStyle,
}: TextStrokeProps) {
  const { theme } = useTheme();
  const resolvedStrokeColor = color ?? theme.colors.textStroke.strokeColor;
  // Автоматически подбираем число копий для гладкого контура при большой толщине
  const resolvedSteps = useMemo(() => {
    if (steps !== undefined) {
      return Math.max(4, Math.round(steps));
    }
    if (stroke <= 1.5) return 8;
    if (stroke <= 3) return 12;
    return 16;
  }, [stroke, steps]);

  // Вычисляем смещения копий по окружности (хук вызывается безусловно до любых return)
  const offsets = useMemo(() => {
    if (stroke <= 0) return [];

    const result: { x: number; y: number }[] = [];
    for (let i = 0; i < resolvedSteps; i++) {
      const angle = (2 * Math.PI * i) / resolvedSteps;
      result.push({
        x: Math.cos(angle) * stroke,
        y: Math.sin(angle) * stroke,
      });
    }
    return result;
  }, [stroke, resolvedSteps]);

  // Если передана строка или число — автоматически оборачиваем в <Text>
  const normalizedChild =
    typeof children === 'string' || typeof children === 'number' ? (
      <Text style={textStyle}>{children}</Text>
    ) : (
      children
    );

  // Если передан невалидный элемент (например, null или фрагмент), рендерим как есть
  if (!isValidElement(normalizedChild)) {
    return <>{children}</>;
  }

  const element = normalizedChild as ReactElement<TextElementProps>;
  const hasShadow = shadow || shadowColor !== undefined;
  const resolvedShadowColor =
    shadowColor ?? theme.colors.textStroke.shadowColor;

  // Если нет ни обводки, ни тени — просто возвращаем исходный текст
  if (offsets.length === 0 && !hasShadow) {
    return <View style={[styles.container, style]}>{element}</View>;
  }

  // Безопасно разворачиваем стили исходного Text (на случай, если style не задан)
  const originalStyle = (StyleSheet.flatten(element.props.style) || {}) as TextStyle;
  const baseTransform = Array.isArray(originalStyle.transform)
    ? originalStyle.transform
    : [];

  // Базовый стиль для копий обводки:
  // backgroundColor и textShadow обнуляются, чтобы фон и тень не размазывались по 8–16 копиям
  const strokeStyle: TextStyle = {
    ...originalStyle,
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    color: resolvedStrokeColor,
    backgroundColor: 'transparent',
    textShadowColor: 'transparent',
    textShadowRadius: 0,
  };

  // Стиль отдельного слоя тени (рендерится один раз под обводкой)
  const shadowStyle: TextStyle = {
    ...originalStyle,
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    color: resolvedShadowColor,
    backgroundColor: 'transparent',
    textShadowColor: resolvedShadowColor,
    textShadowOffset: shadowOffset,
    textShadowRadius: shadowRadius,
  };

  return (
    <View style={[styles.container, style]}>
      {/* Слой тени и обводки: скрыт от касаний и скринридеров (TalkBack / VoiceOver) */}
      <View
        pointerEvents="none"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden={true}
        style={StyleSheet.absoluteFill}
      >
        {/* 1. Слой тени (ниже обводки, чтобы не перекрывать контур) */}
        {hasShadow &&
          cloneElement(element, {
            key: 'stroke-shadow',
            style: shadowStyle,
          })}

        {/* 2. Слой обводки */}
        {offsets.map(({ x, y }, index) =>
          cloneElement(element, {
            key: `stroke-${index}`,
            style: [
              strokeStyle,
              {
                transform: [
                  ...baseTransform,
                  { translateX: x },
                  { translateY: y },
                ],
              },
            ],
          }),
        )}
      </View>

      {/* 3. Оригинальный текст поверх обводки: задаёт реальные размеры и сохраняет onPress */}
      {element}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
  },
});

export default memo(TextStroke);
