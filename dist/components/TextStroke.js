import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, cloneElement, isValidElement, useMemo, } from 'react';
import { StyleSheet, View, } from 'react-native';
export default function TextStroke({ children, color, stroke = 1, style, }) {
    const child = Children.only(children);
    if (!isValidElement(child)) {
        return _jsx(_Fragment, { children: children });
    }
    const element = child;
    /*
     * Этот невидимый Text определяет реальные размеры компонента.
     * Он единственный участвует в layout.
     */
    const offsets = useMemo(() => {
        const result = [];
        // const radius = Math.max(1, Math.round(stroke));
        // for (let y = -radius; y <= radius; y++) {
        //   for (let x = -radius; x <= radius; x++) {
        //     if (x === 0 && y === 0) {
        //       continue;
        //     }
        //     // Берём только точки, находящиеся примерно на окружности.
        //     // Это уменьшает количество копий текста.
        //     if (x * x + y * y <= radius * radius + radius) {
        //       result.push({ x, y });
        //     }
        //   }
        // }
        const radius = Math.max(0.1, stroke);
        const count = 8;
        for (let i = 0; i < count; i++) {
            const angle = (2 * Math.PI * i) / count;
            result.push({
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius,
            });
        }
        return result;
    }, [stroke]);
    /*
     * Стиль исходного Text.
     */
    const originalStyle = StyleSheet.flatten(element.props.style);
    /*
     * Базовый стиль для копий.
     *
     * ВАЖНО:
     * position:absolute означает, что копии НЕ увеличивают
     * размеры TextStroke и НЕ участвуют в layout.
     */
    const strokeStyle = {
        ...originalStyle,
        position: 'absolute',
        left: 0,
        top: 0,
        right: 0,
        color,
    };
    return (_jsxs(View, { style: [styles.container, style], children: [_jsx(View, { style: styles.layout, children: children }), _jsxs(View, { pointerEvents: "none", style: StyleSheet.absoluteFill, children: [offsets.map(({ x, y }, index) => cloneElement(element, {
                        key: `stroke-${index}`,
                        style: [
                            strokeStyle,
                            {
                                transform: [
                                    ...(Array.isArray(originalStyle.transform)
                                        ? originalStyle.transform
                                        : []),
                                    {
                                        translateX: x,
                                    },
                                    {
                                        translateY: y,
                                    },
                                ],
                            },
                        ],
                    })), cloneElement(element, {
                        style: [
                            originalStyle,
                            {
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                right: 0,
                            },
                        ],
                    })] })] }));
}
const styles = StyleSheet.create({
    container: {
        alignSelf: 'flex-start',
    },
    layout: {
        opacity: 0,
    },
});
