import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, } from 'react-native';
import { useTheme } from '../../theme/chlibTheme';
import { useRadioButtonGroup, } from './RadioButtonGroup';
/**
 * Компонент радиокнопки, отрисованный через View (внешнее кольцо + анимированная внутренняя точка).
 * Может использоваться как внутри RadioButton.Group, так и автономно.
 */
export default function RadioButton({ value, label, checked = false, onPress, disabled, color, uncheckedColor, size, borderWidth = 2, labelPosition, animated = true, containerStyle, labelStyle, disabledLabelStyle, }) {
    const { theme } = useTheme();
    const group = useRadioButtonGroup();
    // Определяем итоговые параметры с учетом приоритета: проп кнопки -> проп группы -> значение по умолчанию
    const isChecked = group ? group.value === value : checked;
    const isDisabled = disabled ?? group?.disabled ?? false;
    const resolvedSize = size ?? group?.size ?? 22;
    const resolvedLabelPosition = labelPosition ?? group?.labelPosition ?? 'right';
    const activeColor = color ?? group?.color ?? theme.colors.radioButton.checkedColor;
    const inactiveColor = uncheckedColor ?? group?.uncheckedColor ?? theme.colors.radioButton.uncheckedColor;
    const disabledColor = theme.colors.radioButton.disabledColor;
    // Текущий цвет кольца и точки
    const ringColor = isDisabled
        ? disabledColor
        : isChecked
            ? activeColor
            : inactiveColor;
    // Анимация масштаба внутренней точки (0 -> 1)
    const scaleAnim = useRef(new Animated.Value(isChecked ? 1 : 0)).current;
    useEffect(() => {
        if (!animated) {
            scaleAnim.setValue(isChecked ? 1 : 0);
            return;
        }
        Animated.spring(scaleAnim, {
            toValue: isChecked ? 1 : 0,
            useNativeDriver: true,
            speed: 24,
            bounciness: 6,
        }).start();
    }, [isChecked, animated, scaleAnim]);
    // Обработчик нажатия
    const handlePress = () => {
        if (isDisabled)
            return;
        group?.onValueChange(value);
        onPress?.(value);
    };
    // Размер внутренней точки (~50% от внешнего диаметра)
    const dotSize = Math.round(resolvedSize * 0.5);
    // Рендер подписи (строка или кастомный компонент)
    const renderLabel = () => {
        if (!label)
            return null;
        if (typeof label === 'string') {
            return (_jsx(Text, { style: [
                    styles.label,
                    resolvedLabelPosition === 'left' ? styles.labelLeft : styles.labelRight,
                    {
                        color: isDisabled
                            ? disabledColor
                            : theme.colors.radioButton.labelColor,
                    },
                    labelStyle,
                    isDisabled && disabledLabelStyle,
                ], children: label }));
        }
        return (_jsx(View, { style: resolvedLabelPosition === 'left' ? styles.labelLeft : styles.labelRight, children: label }));
    };
    return (_jsxs(Pressable, { onPress: handlePress, disabled: isDisabled, accessibilityRole: "radio", accessibilityState: { checked: isChecked, disabled: isDisabled }, style: ({ pressed }) => [
            styles.container,
            containerStyle,
            isDisabled && styles.disabled,
            !isDisabled && pressed && styles.pressed,
        ], children: [resolvedLabelPosition === 'left' && renderLabel(), _jsx(View, { style: [
                    styles.outerCircle,
                    {
                        width: resolvedSize,
                        height: resolvedSize,
                        borderRadius: resolvedSize / 2,
                        borderWidth,
                        borderColor: ringColor,
                    },
                ], children: _jsx(Animated.View, { style: {
                        width: dotSize,
                        height: dotSize,
                        borderRadius: dotSize / 2,
                        backgroundColor: isDisabled ? disabledColor : activeColor,
                        opacity: scaleAnim,
                        transform: [{ scale: scaleAnim }],
                    } }) }), resolvedLabelPosition === 'right' && renderLabel()] }));
}
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
    },
    outerCircle: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        fontSize: 16,
    },
    labelRight: {
        marginLeft: 10,
    },
    labelLeft: {
        marginRight: 10,
    },
    pressed: {
        opacity: 0.7,
    },
    disabled: {
        opacity: 0.5,
    },
});
