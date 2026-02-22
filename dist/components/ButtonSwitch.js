"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ButtonSwitch;
const tslib_1 = require("tslib");
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_native_1 = require("react-native");
const Icon_1 = tslib_1.__importDefault(require("./Icon"));
function ButtonSwitch({ onPress, onLongPress, iconOffFamily, nameIconOff, colorIconOff = "#888", textIconOff = "", textOffStyle, iconOnFamily, nameIconOn, colorIconOn = "#2196f3", textIconOn = "", textOnStyle, sizeIcon = 40, pressed: pressedProp, buttonStyle, }) {
    // Локальное состояние только если pressed не передан
    const [internalPressed, setInternalPressed] = (0, react_1.useState)(false);
    // Если передан pressed → используем его, иначе берём локальное состояние
    const isPressed = pressedProp ?? internalPressed;
    const handlePress = (0, react_1.useCallback)(() => {
        if (pressedProp === undefined) {
            // Неконтролируемый режим → переключаем локальное состояние
            setInternalPressed((prev) => !prev);
        }
        onPress();
    }, [onPress, pressedProp]);
    return ((0, jsx_runtime_1.jsx)(react_native_1.Pressable, { onPress: handlePress, onLongPress: onLongPress, style: ({ pressed }) => [styles.button, buttonStyle, pressed && styles.pressed], children: (0, jsx_runtime_1.jsxs)(react_native_1.View, { style: styles.content, children: [(0, jsx_runtime_1.jsx)(Icon_1.default, { family: isPressed ? iconOnFamily : iconOffFamily || iconOnFamily, name: isPressed ? nameIconOn : nameIconOff || nameIconOn, size: sizeIcon, color: isPressed ? colorIconOn : colorIconOff }), (textIconOff || textIconOn) && ((0, jsx_runtime_1.jsx)(react_native_1.Text, { style: [styles.text, isPressed ? textOnStyle : textOffStyle], children: isPressed ? textIconOn : textIconOff || textIconOn }))] }) }));
}
const styles = react_native_1.StyleSheet.create({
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
