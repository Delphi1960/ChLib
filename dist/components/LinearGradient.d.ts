import React, { ReactNode } from "react";
import { ViewProps, StyleProp, ViewStyle } from "react-native";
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
 * Компонент линейного градиента без сторонних нативных зависимостей.
 * Использует нативный `backgroundImage` из React Native 0.87+, поддерживает
 * `colors`, `start`/`end`, `angle`, `locations`, `direction` и цвета из текущей темы.
 */
declare function LinearGradient({ colors, variant, start, end, locations, angle, useAngle, direction, style, children, ...rest }: LinearGradientProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof LinearGradient>;
export default _default;
