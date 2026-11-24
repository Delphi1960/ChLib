import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import TabItem from "./TabItem";
import { useTheme } from "../../theme/chlibTheme";
export default function Tab({ value, onChange, children, styleTabContainer, scrollable = false }) {
    const { theme } = useTheme();
    const styles = StyleSheet.create({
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
    const tabs = React.Children.map(children, (child, index) => React.cloneElement(child, {
        isActive: value === index,
        onPress: () => onChange(index),
    }));
    if (scrollable) {
        return (_jsx(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, style: styles.scroll, contentContainerStyle: [styles.scrollContainer, styleTabContainer], children: tabs }));
    }
    return _jsx(View, { style: [styles.container, styleTabContainer], children: tabs });
}
// Прикрепляем сабкомпонент
Tab.Item = TabItem;
