"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ChTabItem;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_native_1 = require("react-native");
const chlibTheme_1 = require("../../theme/chlibTheme");
function ChTabItem({ title, isActive = false, onPress, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, }) {
    const { theme } = (0, chlibTheme_1.useTheme)();
    const styles = react_native_1.StyleSheet.create({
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
    return ((0, jsx_runtime_1.jsx)(react_native_1.Pressable, { onPress: onPress, style: [
            styles.container,
            itemStyle, // Поменял местами
            isActive ? [styles.activeItemStyle, activeItemStyle] : null, // Поменял местами
        ], children: (0, jsx_runtime_1.jsxs)(react_native_1.View, { style: styles.itemContainer, children: [children && (0, jsx_runtime_1.jsx)(react_native_1.View, { style: styles.marginBottom, children: children }), (0, jsx_runtime_1.jsx)(react_native_1.Text, { style: [
                        styles.itemTextStyle,
                        itemTextStyle, // Поменял местами
                        isActive ? [styles.activeItemTextStyle, activeItemTextStyle] : null, // Поменял местами
                    ], children: title })] }) }));
}
