import { jsx as _jsx } from "react/jsx-runtime";
import React, { useCallback, useEffect, useRef } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import TabItem from "./TabItem";
import { useTheme } from "../../theme/chlibTheme";
export default function Tab({ value, onChange, children, styleTabContainer, scrollable = false }) {
    const { theme } = useTheme();
    const scrollViewRef = useRef(null);
    // Ширина видимой области ScrollView
    const containerWidthRef = useRef(0);
    // Общая ширина содержимого ScrollView
    const contentWidthRef = useRef(0);
    // Позиция (x) и ширина (width) каждой вкладки по её индексу
    const tabLayoutsRef = useRef({});
    /**
     * Плавно прокручивает ScrollView так, чтобы активная вкладка
     * оказалась в видимой области (по возможности по центру).
     */
    const scrollToActiveTab = useCallback((tabIndex, animated = true) => {
        if (!scrollable || !scrollViewRef.current)
            return;
        const layout = tabLayoutsRef.current[tabIndex];
        const containerWidth = containerWidthRef.current;
        if (!layout || containerWidth <= 0)
            return;
        // Центрируем активную вкладку в видимой области
        const targetX = layout.x + layout.width / 2 - containerWidth / 2;
        const contentWidth = contentWidthRef.current;
        const maxScrollX = contentWidth > 0 ? Math.max(0, contentWidth - containerWidth) : targetX;
        const clampedX = Math.max(0, Math.min(targetX, maxScrollX));
        scrollViewRef.current.scrollTo({ x: clampedX, animated });
    }, [scrollable]);
    // Автопрокрутка при изменении активного индекса (например, при свайпе TabView)
    useEffect(() => {
        scrollToActiveTab(value, true);
    }, [value, scrollToActiveTab]);
    const handleScrollViewLayout = (e) => {
        containerWidthRef.current = e.nativeEvent.layout.width;
        scrollToActiveTab(value, false);
    };
    const handleContentSizeChange = (contentWidth) => {
        contentWidthRef.current = contentWidth;
        scrollToActiveTab(value, false);
    };
    const styles = StyleSheet.create({
        container: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-around",
            width: "100%",
            backgroundColor: theme.colors.tab.background,
        },
        scroll: {
            flexGrow: 0,
            width: "100%",
            backgroundColor: theme.colors.tab.background,
        },
        scrollContainer: {
            flexDirection: "row",
            alignItems: "center",
            flexGrow: 1,
            minWidth: "100%",
            paddingHorizontal: 8,
            backgroundColor: theme.colors.tab.background,
        },
    });
    const tabs = React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child))
            return child;
        return React.cloneElement(child, {
            isActive: value === index,
            onPress: () => onChange(index),
            onLayout: (e) => {
                const { x, width } = e.nativeEvent.layout;
                tabLayoutsRef.current[index] = { x, width };
                child.props.onLayout?.(e);
                // Если активная вкладка только что измерилась — прокручиваем к ней
                if (index === value) {
                    scrollToActiveTab(value, false);
                }
            },
        });
    });
    if (scrollable) {
        return (_jsx(ScrollView, { ref: scrollViewRef, horizontal: true, showsHorizontalScrollIndicator: false, style: styles.scroll, contentContainerStyle: [styles.scrollContainer, styleTabContainer], onLayout: handleScrollViewLayout, onContentSizeChange: handleContentSizeChange, children: tabs }));
    }
    return _jsx(View, { style: [styles.container, styleTabContainer], children: tabs });
}
// Прикрепляем сабкомпонент
Tab.Item = TabItem;
