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
        return (<ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} // ⬅️ Фикс отступа
         contentContainerStyle={[styles.scrollContainer, styleTabContainer]}>
        {tabs}
      </ScrollView>);
    }
    return <View style={[styles.container, styleTabContainer]}>{tabs}</View>;
}
// Прикрепляем сабкомпонент
Tab.Item = TabItem;
