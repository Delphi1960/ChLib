import React, { memo, ReactNode, useMemo } from "react";
import { View, ViewProps, StyleProp, ViewStyle } from "react-native";
import { useTheme } from "../theme/chlibTheme";

/**
 * Точка координат градиента (от `0` до `1` по осям X и Y).
 */
export interface LinearGradientPoint {
  x: number;
  y: number;
}

/**
 * Пропсы компонента LinearGradient.
 * Работает на встроенном в React Native (0.87+) свойстве `backgroundImage`
 * без сторонних нативных зависимостей (`react-native-linear-gradient` не требуется).
 * API совместим с `react-native-linear-gradient` (`colors`, `start`, `end`, `locations`, `angle`).
 */
export interface LinearGradientProps extends ViewProps {
  /**
   * Массив цветов градиента (минимум 2 цвета).
   * Если не указан, берутся цвета из текущей темы (`theme.colors.gradient.colorPrimary` или `colorSecondary`).
   */
  colors?: string[];

  /**
   * Пресет цветов из текущей темы (используется, если `colors` не передан).
   * @default 'primary'
   */
  variant?: "primary" | "secondary";

  /**
   * Начальная точка градиента `{ x, y }` в диапазоне `[0..1]`.
   * Например, `{ x: 0, y: 0 }` — верхний левый угол.
   * @default { x: 0.5, y: 0 }
   */
  start?: LinearGradientPoint;

  /**
   * Конечная точка градиента `{ x, y }` в диапазоне `[0..1]`.
   * Например, `{ x: 1, y: 1 }` — нижний правый угол.
   * @default { x: 0.5, y: 1 }
   */
  end?: LinearGradientPoint;

  /**
   * Позиции цветовых остановок (числа от `0` до `1`, соответствующие массиву `colors`).
   * Например: `[0, 0.3, 1]` -> `0%`, `30%`, `100%`.
   */
  locations?: number[];

  /**
   * Угол направления градиента в градусах (по стандарту CSS):
   * - `0` — снизу вверх
   * - `90` — слева направо
   * - `180` — сверху вниз
   * - `270` — справа налево
   * Если задан (и `useAngle !== false`), имеет приоритет над `start` / `end`.
   */
  angle?: number;

  /**
   * Флаг использования `angle` (для совместимости с `react-native-linear-gradient`).
   * По умолчанию `angle` применяется автоматически, если передан.
   * @default true
   */
  useAngle?: boolean;

  /**
   * Прямое CSS-направление градиента (например, `'to right'`, `'to bottom right'`, `'45deg'`).
   * Имеет наивысший приоритет над `angle` и `start` / `end`.
   */
  direction?: string;

  /**
   * Стили контейнера View.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Дочерние элементы, отображаемые поверх градиента.
   */
  children?: ReactNode;
}

/**
 * Вычисляет CSS-угол в градусах из пары точек `start` -> `end`.
 */
function pointsToCssAngle(
  start: LinearGradientPoint,
  end: LinearGradientPoint
): string {
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  if (dx === 0 && dy === 0) {
    return "180deg";
  }

  const rawDeg = (Math.atan2(dx, -dy) * 180) / Math.PI;
  const normalized = ((rawDeg % 360) + 360) % 360;
  const rounded = Math.round(normalized * 100) / 100;
  return `${rounded}deg`;
}

/**
 * Компонент линейного градиента без сторонних нативных зависимостей.
 * Использует нативный `backgroundImage` из React Native 0.87+, поддерживает
 * `colors`, `start`/`end`, `angle`, `locations`, `direction` и цвета из текущей темы.
 */
function LinearGradient({
  colors,
  variant = "primary",
  start = { x: 0.5, y: 0 },
  end = { x: 0.5, y: 1 },
  locations,
  angle,
  useAngle = true,
  direction,
  style,
  children,
  ...rest
}: LinearGradientProps) {
  const { theme } = useTheme();

  // Определяем итоговый массив цветов (с фоллбэком на тему)
  const resolvedColors = useMemo(() => {
    const source =
      colors && colors.length > 0
        ? colors
        : variant === "secondary"
          ? theme.colors.gradient.colorSecondary
          : theme.colors.gradient.colorPrimary;

    // Для валидного linear-gradient требуется минимум 2 цвета
    if (source.length === 1) {
      return [source[0], source[0]];
    }
    return source;
  }, [colors, variant, theme.colors.gradient]);

  // Вычисляем направление градиента
  const resolvedDirection = useMemo(() => {
    if (direction) return direction;
    if (useAngle && typeof angle === "number" && Number.isFinite(angle)) {
      const normalized = ((angle % 360) + 360) % 360;
      return `${normalized}deg`;
    }
    return pointsToCssAngle(start, end);
  }, [direction, useAngle, angle, start.x, start.y, end.x, end.y]);

  // Формируем массив colorStops для нативного backgroundImage
  const backgroundImage = useMemo(() => {
    const colorStops = resolvedColors.map((color, index) => {
      const loc = locations?.[index];
      if (typeof loc === "number" && Number.isFinite(loc)) {
        const clampedPct = Math.round(Math.min(Math.max(loc, 0), 1) * 10000) / 100;
        return { color, positions: [`${clampedPct}%`] };
      }
      return { color };
    });

    return [
      {
        type: "linear-gradient" as const,
        direction: resolvedDirection,
        colorStops,
      },
    ];
  }, [resolvedColors, resolvedDirection, locations]);

  return (
    <View style={[{ backgroundImage }, style]} {...rest}>
      {children}
    </View>
  );
}

export default memo(LinearGradient);
