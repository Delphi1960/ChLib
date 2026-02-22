"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = CheckBox;
const tslib_1 = require("tslib");
const jsx_runtime_1 = require("react/jsx-runtime");
const react_native_1 = require("react-native");
const Icon_1 = tslib_1.__importDefault(require("./Icon"));
const chlibTheme_1 = require("../theme/chlibTheme");
function CheckBox({ checked, onPress, label, containerStyle, boxStyle, labelStyle, checkedIconName = "check-circle", uncheckedIconName = "radiobox-blank", iconFamily = "MaterialDesignIcons", iconSize = 24, iconColor, disabled = false, styleDisabled, disabledLabelStyle, }) {
    const { theme } = (0, chlibTheme_1.useTheme)(); // достаём тему
    const handlePress = (event) => {
        if (!disabled)
            onPress(event);
    };
    const currentIconName = checked ? checkedIconName : uncheckedIconName;
    const currentIconColor = disabled
        ? theme.colors.checkbox.disabledColor
        : iconColor || (checked ? theme.colors.checkbox.checkedColor : theme.colors.checkbox.uncheckedColor);
    return ((0, jsx_runtime_1.jsxs)(react_native_1.Pressable, { onPress: handlePress, disabled: disabled, style: ({ pressed }) => [
            styles.container,
            containerStyle,
            disabled && (styleDisabled || styles.defaultDisabledStyle),
            !disabled && pressed && styles.pressed,
        ], children: [(0, jsx_runtime_1.jsx)(react_native_1.View, { style: [
                    styles.box,
                    {
                        borderColor: theme.colors.checkbox.borderColor,
                    },
                    boxStyle,
                ], children: (0, jsx_runtime_1.jsx)(Icon_1.default, { name: currentIconName, family: iconFamily, size: iconSize, color: currentIconColor }) }), label && ((0, jsx_runtime_1.jsx)(react_native_1.Text, { style: [
                    styles.label,
                    { color: disabled ? theme.colors.checkbox.disabledColor : theme.colors.checkbox.labelColor },
                    labelStyle,
                    disabled && disabledLabelStyle,
                ], children: label }))] }));
}
const styles = react_native_1.StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        paddingVertical: 10,
    },
    box: {
        justifyContent: "center",
        alignItems: "center",
        marginRight: 8,
    },
    label: {
        fontSize: 16,
    },
    pressed: {
        opacity: 0.7,
    },
    defaultDisabledStyle: {
        opacity: 0.6,
    },
});
