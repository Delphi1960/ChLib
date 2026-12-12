import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { Pressable, StyleSheet, View, } from 'react-native';
import { useTheme } from '../../theme/chlibTheme';
import CardHeader from './CardHeader';
/**
 * Универсальный компонент карточки (`Card`) с вариантами `elevated`, `outlined`, `filled`,
 * поддержкой нажатия (`onPress`) и подкомпонентами `Card.Header`, `Card.Cover`, `Card.Content`, `Card.Actions`.
 */
function Card({ variant = 'elevated', radius = 14, padding, title, subtitle, onPress, onLongPress, disabled = false, backgroundColor, borderColor, elevation = 3, style, children, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const isDark = theme.mode === 'dark';
    const resolvedBg = backgroundColor ??
        (variant === 'filled'
            ? theme.colors.card.filledBackground
            : variant === 'outlined'
                ? theme.colors.card.outlinedBackground
                : theme.colors.card.background);
    const resolvedBorder = borderColor ?? theme.colors.card.border;
    const variantStyle = variant === 'elevated'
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
    const innerContent = (_jsxs(View, { style: [
            styles.inner,
            { borderRadius: radius },
            padding !== undefined && { padding },
        ], children: [title ? _jsx(CardHeader, { title: title, subtitle: subtitle }) : null, children] }));
    const isInteractive = Boolean(onPress || onLongPress);
    if (isInteractive) {
        return (_jsx(Pressable, { testID: testID, disabled: disabled, onPress: onPress, onLongPress: onLongPress, accessibilityRole: "button", accessibilityLabel: accessibilityLabel ?? title, accessibilityState: { disabled }, style: ({ pressed }) => [
                styles.outer,
                { borderRadius: radius },
                variantStyle,
                disabled && styles.disabled,
                pressed && !disabled && styles.pressed,
                style,
            ], children: innerContent }));
    }
    return (_jsx(View, { testID: testID, accessibilityLabel: accessibilityLabel, style: [styles.outer, { borderRadius: radius }, variantStyle, style], children: innerContent }));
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
