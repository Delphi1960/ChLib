import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from "react";
import { View, Pressable, Text, StyleSheet, } from "react-native";
import { useTheme } from "../../theme/chlibTheme";
/**
 * Компонент одной вкладки внутри `Tabs.Tab`.
 */
function ChTabItem({ title, isActive = false, disabled = false, onPress, onLayout, iconPosition = "left", itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, testID, }) {
    const { theme } = useTheme();
    const isVertical = iconPosition === "top";
    const isRight = iconPosition === "right";
    return (_jsx(Pressable, { testID: testID, onPress: disabled ? undefined : onPress, disabled: disabled, onLayout: onLayout, accessibilityRole: "tab", accessibilityState: { selected: isActive, disabled }, style: ({ pressed }) => [
            styles.container,
            itemStyle,
            isActive && {
                backgroundColor: theme.colors.tab.activeItemBackground,
                borderColor: theme.colors.tab.activeItemText,
            },
            isActive && activeItemStyle,
            disabled && styles.disabled,
            !disabled && pressed && styles.pressed,
        ], children: _jsxs(View, { style: [
                styles.itemContainer,
                isVertical && styles.itemContainerVertical,
                isRight && styles.itemContainerReverse,
            ], children: [children ? _jsx(View, { children: children }) : null, _jsx(Text, { numberOfLines: 1, style: [
                        styles.itemText,
                        { color: theme.colors.tab.itemText },
                        itemTextStyle,
                        isActive && styles.activeItemText,
                        isActive && { color: theme.colors.tab.activeItemText },
                        isActive && activeItemTextStyle,
                    ], children: title })] }) }));
}
const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderBottomWidth: 2,
        borderColor: "transparent",
    },
    itemContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
    },
    itemContainerVertical: {
        flexDirection: "column",
        gap: 4,
    },
    itemContainerReverse: {
        flexDirection: "row-reverse",
    },
    itemText: {
        fontSize: 16,
    },
    activeItemText: {
        fontWeight: "bold",
    },
    pressed: {
        opacity: 0.7,
    },
    disabled: {
        opacity: 0.45,
    },
});
export default memo(ChTabItem);
