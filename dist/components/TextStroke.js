import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cloneElement, isValidElement, memo, useMemo, } from 'react';
import { StyleSheet, View, Text, } from 'react-native';
import { useTheme } from '../theme/chlibTheme';
/**
 * Компонент для отрисовки текста с контурной обводкой и опциональной тенью.
 * Слои снизу вверх: тень -> обводка -> оригинальный текст.
 */
function TextStroke({ children, color, stroke = 1, steps, shadow = false, shadowColor, shadowOffset = { width: 2, height: 2 }, shadowRadius = 3, style, textStyle, }) {
    const { theme } = useTheme();
    const resolvedStrokeColor = color ?? theme.colors.textStroke.strokeColor;
    // Автоматически подбираем число копий для гладкого контура при большой толщине
    const resolvedSteps = useMemo(() => {
        if (steps !== undefined) {
            return Math.max(4, Math.round(steps));
        }
        if (stroke <= 1.5)
            return 8;
        if (stroke <= 3)
            return 12;
        return 16;
    }, [stroke, steps]);
    // Вычисляем смещения копий по окружности (хук вызывается безусловно до любых return)
    const offsets = useMemo(() => {
        if (stroke <= 0)
            return [];
        const result = [];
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
    const normalizedChild = typeof children === 'string' || typeof children === 'number' ? (_jsx(Text, { style: textStyle, children: children })) : (children);
    // Если передан невалидный элемент (например, null или фрагмент), рендерим как есть
    if (!isValidElement(normalizedChild)) {
        return _jsx(_Fragment, { children: children });
    }
    const element = normalizedChild;
    const hasShadow = shadow || shadowColor !== undefined;
    const resolvedShadowColor = shadowColor ?? theme.colors.textStroke.shadowColor;
    // Если нет ни обводки, ни тени — просто возвращаем исходный текст
    if (offsets.length === 0 && !hasShadow) {
        return _jsx(View, { style: [styles.container, style], children: element });
    }
    // Безопасно разворачиваем стили исходного Text (на случай, если style не задан)
    const originalStyle = (StyleSheet.flatten(element.props.style) || {});
    const baseTransform = Array.isArray(originalStyle.transform)
        ? originalStyle.transform
        : [];
    // Базовый стиль для копий обводки:
    // backgroundColor и textShadow обнуляются, чтобы фон и тень не размазывались по 8–16 копиям
    const strokeStyle = {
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
    const shadowStyle = {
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
    return (_jsxs(View, { style: [styles.container, style], children: [_jsxs(View, { pointerEvents: "none", accessible: false, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, style: StyleSheet.absoluteFill, children: [hasShadow &&
                        cloneElement(element, {
                            key: 'stroke-shadow',
                            style: shadowStyle,
                        }), offsets.map(({ x, y }, index) => cloneElement(element, {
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
                    }))] }), element] }));
}
const styles = StyleSheet.create({
    container: {
        alignSelf: 'flex-start',
    },
});
export default memo(TextStroke);
