import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useCallback } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import Icon from "./Icon";
export default function ButtonSwitch({ onPress, onLongPress, iconOffFamily, nameIconOff, colorIconOff = "#888", textIconOff = "", textOffStyle, iconOnFamily, nameIconOn, colorIconOn = "#2196f3", textIconOn = "", textOnStyle, sizeIcon = 40, pressed: pressedProp, buttonStyle, }) {
    // Локальное состояние только если pressed не передан
    const [internalPressed, setInternalPressed] = useState(false);
    // Если передан pressed → используем его, иначе берём локальное состояние
    const isPressed = pressedProp ?? internalPressed;
    const handlePress = useCallback(() => {
        if (pressedProp === undefined) {
            // Неконтролируемый режим → переключаем локальное состояние
            setInternalPressed((prev) => !prev);
        }
        onPress();
    }, [onPress, pressedProp]);
    return (_jsx(Pressable, { onPress: handlePress, onLongPress: onLongPress, style: ({ pressed }) => [styles.button, buttonStyle, pressed && styles.pressed], children: _jsxs(View, { style: styles.content, children: [_jsx(Icon, { family: isPressed ? iconOnFamily : iconOffFamily || iconOnFamily, name: isPressed ? nameIconOn : nameIconOff || nameIconOn, size: sizeIcon, color: isPressed ? colorIconOn : colorIconOff }), (textIconOff || textIconOn) && (_jsx(Text, { style: [styles.text, isPressed ? textOnStyle : textOffStyle], children: isPressed ? textIconOn : textIconOff || textIconOn }))] }) }));
}
const styles = StyleSheet.create({
    button: {
        flexDirection: "row",
        alignItems: "center",
        padding: 4,
        borderRadius: 8,
        // backgroundColor: 'yellow',
    },
    pressed: {
        opacity: 0.7,
    },
    content: {
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        fontSize: 12,
        color: "#000",
        marginTop: -3,
    },
});
