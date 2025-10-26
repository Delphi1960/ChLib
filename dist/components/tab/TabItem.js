// ChTabItem.tsx
import React from "react";
import { View, Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../../theme/chlibTheme";
export default function ChTabItem({ title, isActive = false, onPress, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, }) {
    const { theme } = useTheme();
    const styles = StyleSheet.create({
        container: {
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderBottomWidth: 2,
            borderColor: "transparent",
        },
        itemContainer: { flexDirection: "row", alignItems: "center" },
        activeItemStyle: {
            backgroundColor: theme.colors.tab.activeItemBackground,
            borderColor: theme.colors.tab.activeItemText,
        },
        marginBottom: { marginBottom: 0 },
        itemTextStyle: {
            fontSize: 16,
            color: theme.colors.tab.itemText,
        },
        activeItemTextStyle: {
            color: theme.colors.tab.activeItemText,
            fontWeight: "bold",
        },
    });
    return (React.createElement(Pressable, { onPress: onPress, style: [
            styles.container,
            itemStyle, // Поменял местами
            isActive ? [styles.activeItemStyle, activeItemStyle] : null, // Поменял местами
        ] },
        React.createElement(View, { style: styles.itemContainer },
            children && React.createElement(View, { style: styles.marginBottom }, children),
            React.createElement(Text, { style: [
                    styles.itemTextStyle,
                    itemTextStyle, // Поменял местами
                    isActive ? [styles.activeItemTextStyle, activeItemTextStyle] : null, // Поменял местами
                ] }, title))));
}
