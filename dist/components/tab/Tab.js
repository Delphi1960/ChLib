"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Tab;
const tslib_1 = require("tslib");
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = tslib_1.__importDefault(require("react"));
const react_native_1 = require("react-native");
const TabItem_1 = tslib_1.__importDefault(require("./TabItem"));
const chlibTheme_1 = require("../../theme/chlibTheme");
function Tab({ value, onChange, children, styleTabContainer, scrollable = false }) {
    const { theme } = (0, chlibTheme_1.useTheme)();
    const styles = react_native_1.StyleSheet.create({
        container: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-around",
            width: "100%",
            backgroundColor: theme.colors.tab.background,
        },
        scroll: { flexGrow: 0 }, // ⬅️ Фикс отступа
        scrollContainer: {
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 8,
            backgroundColor: theme.colors.tab.background,
        },
    });
    const tabs = react_1.default.Children.map(children, (child, index) => react_1.default.cloneElement(child, {
        isActive: value === index,
        onPress: () => onChange(index),
    }));
    if (scrollable) {
        return ((0, jsx_runtime_1.jsx)(react_native_1.ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, style: styles.scroll, contentContainerStyle: [styles.scrollContainer, styleTabContainer], children: tabs }));
    }
    return (0, jsx_runtime_1.jsx)(react_native_1.View, { style: [styles.container, styleTabContainer], children: tabs });
}
// Прикрепляем сабкомпонент
Tab.Item = TabItem_1.default;
