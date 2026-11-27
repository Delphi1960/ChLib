import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from "react";
import { View, Text, Pressable, StyleSheet, } from "react-native";
import Icon from "./Icon";
import { useTheme } from "../theme/chlibTheme";
/**
 * Компонент флажка (CheckBox) с поддержкой кастомных иконок, режима `radio`,
 * расположения подписи (`left` / `right`) и автоматической адаптацией к теме.
 */
function CheckBox({ checked, onPress, label, labelPosition = "right", containerStyle, style, type = "checkbox", boxStyle, labelStyle, checkedIconName = type === "radio" ? "radiobox-marked" : "checkbox-marked", uncheckedIconName = type === "radio"
    ? "radiobox-blank"
    : "checkbox-blank-outline", iconFamily = "MaterialDesignIcons", iconSize = 24, iconColor, uncheckedColor, disabled = false, styleDisabled, disabledLabelStyle, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const handlePress = (event) => {
        if (!disabled) {
            onPress?.(event);
        }
    };
    const currentIconName = checked ? checkedIconName : uncheckedIconName;
    const currentIconColor = disabled
        ? theme.colors.checkbox.disabledColor
        : checked
            ? iconColor || theme.colors.checkbox.checkedColor
            : uncheckedColor || iconColor || theme.colors.checkbox.uncheckedColor;
    // Рендер подписи (строка или кастомный ReactNode)
    const renderLabel = () => {
        if (!label)
            return null;
        if (typeof label === "string") {
            return (_jsx(Text, { style: [
                    styles.label,
                    labelPosition === "left" ? styles.labelLeft : styles.labelRight,
                    {
                        color: disabled
                            ? theme.colors.checkbox.disabledColor
                            : theme.colors.checkbox.labelColor,
                    },
                    labelStyle,
                    disabled && disabledLabelStyle,
                ], children: label }));
        }
        return (_jsx(View, { style: labelPosition === "left" ? styles.labelLeft : styles.labelRight, children: label }));
    };
    return (_jsxs(Pressable, { testID: testID, onPress: handlePress, disabled: disabled, accessibilityRole: type === "radio" ? "radio" : "checkbox", accessibilityLabel: accessibilityLabel ?? (typeof label === "string" ? label : undefined), accessibilityState: { checked, disabled }, style: ({ pressed }) => [
            styles.container,
            containerStyle,
            style,
            disabled && (styleDisabled || styles.defaultDisabledStyle),
            !disabled && pressed && styles.pressed,
        ], children: [labelPosition === "left" && renderLabel(), _jsx(View, { style: [
                    styles.box,
                    { borderColor: theme.colors.checkbox.borderColor },
                    boxStyle,
                ], children: _jsx(Icon, { name: currentIconName, family: iconFamily, size: iconSize, color: currentIconColor }) }), labelPosition === "right" && renderLabel()] }));
}
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        paddingVertical: 6,
    },
    box: {
        justifyContent: "center",
        alignItems: "center",
    },
    label: {
        fontSize: 16,
    },
    labelRight: {
        marginLeft: 8,
    },
    labelLeft: {
        marginRight: 8,
    },
    pressed: {
        opacity: 0.7,
    },
    defaultDisabledStyle: {
        opacity: 0.6,
    },
});
export default memo(CheckBox);
