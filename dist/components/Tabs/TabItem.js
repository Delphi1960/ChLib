import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../../theme/chlibTheme";
export default function ChTabItem({ title, isActive = false, onPress, onLayout, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, }) {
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
    return (_jsx(Pressable, { onPress: onPress, onLayout: onLayout, style: [
            styles.container,
            itemStyle, // Поменял местами
            isActive ? [styles.activeItemStyle, activeItemStyle] : null, // Поменял местами
        ], children: _jsxs(View, { style: styles.itemContainer, children: [children && _jsx(View, { style: styles.marginBottom, children: children }), _jsx(Text, { style: [
                        styles.itemTextStyle,
                        itemTextStyle, // Поменял местами
                        isActive ? [styles.activeItemTextStyle, activeItemTextStyle] : null, // Поменял местами
                    ], children: title })] }) }));
}
