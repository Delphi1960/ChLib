import React, { useState, useCallback } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import Icon from "./Icon";
export default function ButtonSwitch({ onPress, onLongPress, nameIconOff, colorIconOff = "#888", textIconOff = "", textOffStyle, nameIconOn, colorIconOn = "#2196f3", textIconOn = "", textOnStyle, sizeIcon = 40, pressed: pressedProp, buttonStyle, }) {
    // Локальное состояние только если pressed не передан
    const [internalPressed, setInternalPressed] = useState(false);
    // Если передан pressed → используем его, иначе берём локальное состояние
    const isPressed = pressedProp !== null && pressedProp !== void 0 ? pressedProp : internalPressed;
    const handlePress = useCallback(() => {
        if (pressedProp === undefined) {
            // Неконтролируемый режим → переключаем локальное состояние
            setInternalPressed((prev) => !prev);
        }
        onPress();
    }, [onPress, pressedProp]);
    return (React.createElement(Pressable, { onPress: handlePress, onLongPress: onLongPress, style: ({ pressed }) => [styles.button, buttonStyle, pressed && styles.pressed] },
        React.createElement(View, { style: styles.content },
            React.createElement(Icon, { name: isPressed ? nameIconOn : nameIconOff || nameIconOn, size: sizeIcon, color: isPressed ? colorIconOn : colorIconOff }),
            (textIconOff || textIconOn) && (React.createElement(Text, { style: [styles.text, isPressed ? textOnStyle : textOffStyle] }, isPressed ? textIconOn : textIconOff || textIconOn)))));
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
