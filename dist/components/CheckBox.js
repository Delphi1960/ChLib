import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, Pressable, StyleSheet, } from "react-native";
import Icon from "./Icon";
import { useTheme } from "../theme/chlibTheme";
export default function CheckBox({ checked, onPress, label, containerStyle, type = "checkbox", boxStyle, labelStyle, checkedIconName = type === "radio" ? "radiobox-marked" : "checkbox-marked", uncheckedIconName = type === "radio"
    ? "radiobox-blank"
    : "checkbox-blank-outline", iconFamily = "MaterialDesignIcons", iconSize = 24, iconColor, disabled = false, styleDisabled, disabledLabelStyle, }) {
    const { theme } = useTheme(); // достаём тему
    const handlePress = (event) => {
        if (!disabled)
            onPress(event);
    };
    const currentIconName = checked ? checkedIconName : uncheckedIconName;
    const currentIconColor = disabled
        ? theme.colors.checkbox.disabledColor
        : iconColor ||
            (checked
                ? theme.colors.checkbox.checkedColor
                : theme.colors.checkbox.uncheckedColor);
    return (_jsxs(Pressable, { onPress: handlePress, disabled: disabled, style: ({ pressed }) => [
            styles.container,
            containerStyle,
            disabled && (styleDisabled || styles.defaultDisabledStyle),
            !disabled && pressed && styles.pressed,
        ], children: [_jsx(View, { style: [
                    styles.box,
                    {
                        borderColor: theme.colors.checkbox.borderColor,
                    },
                    boxStyle,
                ], children: _jsx(Icon, { name: currentIconName, family: iconFamily, size: iconSize, color: currentIconColor }) }), label && (_jsx(Text, { style: [
                    styles.label,
                    {
                        color: disabled
                            ? theme.colors.checkbox.disabledColor
                            : theme.colors.checkbox.labelColor,
                    },
                    labelStyle,
                    disabled && disabledLabelStyle,
                ], children: label }))] }));
}
const styles = StyleSheet.create({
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
