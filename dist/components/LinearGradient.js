import { jsx as _jsx } from "react/jsx-runtime";
import { memo, useMemo } from "react";
import { View } from "react-native";
import { useTheme } from "../theme/chlibTheme";
/**
 * Вычисляет CSS-угол в градусах из пары точек `start` -> `end`.
 */
function pointsToCssAngle(start, end) {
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
function LinearGradient({ colors, variant = "primary", start = { x: 0.5, y: 0 }, end = { x: 0.5, y: 1 }, locations, angle, useAngle = true, direction, style, children, ...rest }) {
    const { theme } = useTheme();
    // Определяем итоговый массив цветов (с фоллбэком на тему)
    const resolvedColors = useMemo(() => {
        const source = colors && colors.length > 0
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
        if (direction)
            return direction;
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
                type: "linear-gradient",
                direction: resolvedDirection,
                colorStops,
            },
        ];
    }, [resolvedColors, resolvedDirection, locations]);
    return (_jsx(View, { style: [{ backgroundImage }, style], ...rest, children: children }));
}
export default memo(LinearGradient);
