import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useState, useCallback } from "react";
import { Pressable, Text, View, StyleSheet, } from "react-native";
import Icon from "./Icon";
import { useTheme } from "../theme/chlibTheme";
/**
 * Кнопка-переключатель на базе иконки с опциональной подписью.
 * Поддерживает контролируемый (`pressed`) и неконтролируемый (`defaultPressed`) режимы,
 * разные иконки/цвета/тексты для состояний вкл/выкл и автоматическую адаптацию к теме.
 */
function ButtonSwitch({ onPress, onLongPress, iconOffFamily, nameIconOff, colorIconOff, textIconOff = "", textOffStyle, iconOnFamily, nameIconOn, colorIconOn, textIconOn = "", textOnStyle, sizeIcon = 40, pressed: pressedProp, defaultPressed = false, disabled = false, buttonStyle, style, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const resolvedColorOff = colorIconOff ?? theme.colors.buttonSwitch.colorIconOff;
    const resolvedColorOn = colorIconOn ?? theme.colors.buttonSwitch.colorIconOn;
    // Локальное состояние используется только в неконтролируемом режиме (когда pressed не передан)
    const [internalPressed, setInternalPressed] = useState(defaultPressed);
    // Итоговое состояние переключения
    const isPressed = pressedProp ?? internalPressed;
    const handlePress = useCallback(() => {
        if (disabled)
            return;
        const nextPressed = !isPressed;
        if (pressedProp === undefined) {
            setInternalPressed(nextPressed);
        }
        onPress?.(nextPressed);
    }, [disabled, isPressed, onPress, pressedProp]);
    const currentLabel = isPressed ? textIconOn : textIconOff || textIconOn;
    return (_jsx(Pressable, { testID: testID, onPress: handlePress, onLongPress: disabled ? undefined : onLongPress, disabled: disabled, accessibilityRole: "switch", accessibilityLabel: accessibilityLabel ?? (currentLabel || nameIconOn), accessibilityState: { checked: isPressed, disabled }, style: ({ pressed }) => [
            styles.button,
            buttonStyle,
            style,
            disabled && styles.disabled,
            !disabled && pressed && styles.pressed,
        ], children: _jsxs(View, { style: styles.content, children: [_jsx(Icon, { family: isPressed ? iconOnFamily : iconOffFamily || iconOnFamily, name: isPressed ? nameIconOn : nameIconOff || nameIconOn, size: sizeIcon, color: disabled
                        ? theme.colors.button.iconDisabledColor
                        : isPressed
                            ? resolvedColorOn
                            : resolvedColorOff }), (textIconOff || textIconOn) ? (_jsx(Text, { style: [
                        styles.text,
                        {
                            color: disabled
                                ? theme.colors.button.disabledTextColor
                                : theme.colors.text,
                        },
                        isPressed ? textOnStyle : textOffStyle,
                    ], children: currentLabel })) : null] }) }));
}
const styles = StyleSheet.create({
    button: {
        flexDirection: "row",
        alignItems: "center",
        padding: 4,
        borderRadius: 8,
    },
    pressed: {
        opacity: 0.7,
    },
    disabled: {
        opacity: 0.5,
    },
    content: {
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        fontSize: 12,
        marginTop: -3,
    },
});
export default memo(ButtonSwitch);
