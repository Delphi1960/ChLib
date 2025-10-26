// CheckBox.tsx
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Icon from "./Icon";
import { useTheme } from "../theme/chlibTheme";
export default function CheckBox({ checked, onPress, label, containerStyle, boxStyle, labelStyle, checkedIconName = "check-circle", uncheckedIconName = "radiobox-blank", iconFamily = "MaterialDesignIcons", iconSize = 24, iconColor, disabled = false, styleDisabled, disabledLabelStyle, }) {
    const { theme } = useTheme(); // достаём тему
    const handlePress = (event) => {
        if (!disabled)
            onPress(event);
    };
    const currentIconName = checked ? checkedIconName : uncheckedIconName;
    const currentIconColor = disabled
        ? theme.colors.checkbox.disabledColor
        : iconColor || (checked ? theme.colors.checkbox.checkedColor : theme.colors.checkbox.uncheckedColor);
    return (React.createElement(Pressable, { onPress: handlePress, disabled: disabled, style: ({ pressed }) => [
            styles.container,
            containerStyle,
            disabled && (styleDisabled || styles.defaultDisabledStyle),
            !disabled && pressed && styles.pressed,
        ] },
        React.createElement(View, { style: [
                styles.box,
                {
                    borderColor: theme.colors.checkbox.borderColor,
                },
                boxStyle,
            ] },
            React.createElement(Icon, { name: currentIconName, family: iconFamily, size: iconSize, color: currentIconColor })),
        label && (React.createElement(Text, { style: [
                styles.label,
                { color: disabled ? theme.colors.checkbox.disabledColor : theme.colors.checkbox.labelColor },
                labelStyle,
                disabled && disabledLabelStyle,
            ] }, label))));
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
